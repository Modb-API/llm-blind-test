const $ = (id) => document.getElementById(id);
const get = (id) => $(id).value.trim();
function ensure(ok, msg) {
  if (!ok) throw Error(msg);
}
function parse(text, label) {
  try {
    return JSON.parse(text);
  } catch (e) {
    throw Error(label + "：" + e.message);
  }
}
const fmt = (obj) => JSON.stringify(obj, null, 2);
let extension = "txt";
function show(message, output, ext = "txt", bad = false) {
  extension = ext;
  $("status").textContent = message;
  $("status").className = bad ? "bad" : "";
  $("result").textContent = output;
  $("copy").disabled = $("save").disabled = !output;
  $("copy").textContent = "复制";
}
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("result").textContent);
    $("copy").textContent = "已复制";
  } catch {
    $("copy").textContent = "请选中文本复制";
  }
};
$("save").onclick = () => {
  const a = document.createElement("a");
  a.download = document.body.dataset.tool + "." + extension;
  a.href = URL.createObjectURL(
    new Blob([$("result").textContent], { type: "text/plain;charset=utf-8" }),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
};
$("settings").onsubmit = (e) => e.preventDefault();

let rows, names, votes, left;
function render() {
  const i = votes.length;
  const complete = i === rows.length;
  $("actions").hidden = $("review").hidden = complete;
  $("actions").hidden = !complete;
  $("result").hidden = !complete;
  if (complete) {
    const tally = { a: 0, b: 0, tie: 0 };
    for (const v of votes) tally[v.winner]++;
    $("heading").textContent = "评审结果";
    $("exit").textContent = "返回题组";
    show(
      `${names.a} ${tally.a} 胜 · ${names.b} ${tally.b} 胜 · ${tally.tie} 平`,
      fmt({ names, tally, votes }),
      "json",
    );
    return;
  }
  left = Math.random() < 0.5 ? "a" : "b";
  const right = left === "a" ? "b" : "a",
    row = rows[i];
  $("heading").textContent = `第 ${i + 1} / ${rows.length} 题`;
  $("status").textContent = "选择你更认可的回答";
  $("status").className = "";
  $("question").textContent = row.q;
  $("left").textContent = row[left];
  $("right").textContent = row[right];
  $("undo").disabled = !i;
  $("exit").textContent = "退出评审";
}
$("start").onclick = () => {
  try {
    names = { a: get("a"), b: get("b") };
    ensure(names.a && names.b && names.a !== names.b, "请输入两个不同的来源名");
    rows = get("data")
      .split(/\r?\n/)
      .map((line, i) => {
        const r = parse(line, `第 ${i + 1} 行`);
        ensure(
          ["q", "a", "b"].every((k) => typeof r?.[k] === "string" && r[k].trim()),
          `第 ${i + 1} 行需要非空字符串 q、a、b`,
        );
        return r;
      });
    votes = [];
    $("settings").hidden = true;
    $("work").className = "review";
    $("exit").hidden = false;
    render();
  } catch (e) {
    show(e.message, "", "txt", true);
  }
};
for (const button of $("vote").querySelectorAll("button"))
  button.onclick = () => {
    if ($("review").hidden) return;
    const choice = button.dataset.choice;
    votes.push({
      number: votes.length + 1,
      question: rows[votes.length].q,
      left,
      winner: choice === "tie" ? "tie" : choice === "left" ? left : left === "a" ? "b" : "a",
    });
    render();
  };
$("undo").onclick = () => {
  votes.pop();
  render();
};
function home() {
  $("work").className = "";
  $("settings").hidden = false;
  $("exit").hidden = $("review").hidden = $("actions").hidden = true;
  $("result").hidden = false;
  $("heading").textContent = "评审方法";
  show("开始后题组和来源将隐藏", "请按同一标准比较每组回答。完成所有投票后可查看并导出汇总。");
}
$("exit").onclick = home;
$("reset").onclick = () => {
  $("settings").reset();
  home();
};
home();
