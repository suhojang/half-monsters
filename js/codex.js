// 괴물 도감. 누른 칸만 색이 돌아온다. 이름과 자막은 게임 데이터 그대로다.
(() => {
  const { fronts, backs, captions, acts, walks } = window.GAME_WORDS.halves;
  const book = document.querySelector(".codex");
  const grid = book.querySelector(".grid");
  const card = book.querySelector(".card");
  const count = book.querySelector(".count");
  const met = new Set();
  const cells = [];
  grid.style.setProperty("--backs", backs.length);
  // 한 줄이 여덟 칸을 넘으면 휴대폰에서 손가락보다 작아진다. 칸을 줄이지 않고 옆으로 밀어 보게 한다.
  if (backs.length > 8) grid.classList.add("wide");

  function picture(id) {
    const image = new Image(480, 490);
    image.loading = "lazy";
    image.src = `img/monster/${id}.webp`;
    image.alt = "";
    return image;
  }

  function meet(f, b, isFirst = false) {
    const cell = cells[f * backs.length + b];
    met.add(cell);
    grid.querySelector('[aria-pressed="true"]')?.setAttribute("aria-pressed", "false");
    cell.classList.add("met");
    cell.setAttribute("aria-pressed", "true");
    cell.setAttribute("aria-label", `${fronts[f][1]}${backs[b][1]}`);
    count.textContent = `${met.size} / ${cells.length}`;
    if (isFirst) return;
    card.querySelector(".half.front").src = `img/monster/${fronts[f][0]}.webp`;
    card.querySelector(".half.back").src = `img/monster/${backs[b][0]}.webp`;
    card.querySelector("h3").textContent = fronts[f][1] + backs[b][1];
    card.querySelector(".line").textContent = captions[f][b];
    card.querySelector(".act").textContent = acts[f];
    card.querySelector(".walk").textContent = walks[b];
    const joint = card.querySelector(".joint");
    joint.classList.remove("fresh");
    void joint.offsetWidth;
    joint.classList.add("fresh");
    // 좁은 화면에서는 괴물이 도감 아래에 있어 보이지 않을 때만 데려온다.
    const { top, bottom } = card.getBoundingClientRect();
    if (top > innerHeight * 0.75 || bottom < 0) card.scrollIntoView({ block: "center" });
  }

  fronts.forEach(([front], f) => backs.forEach(([back], b) => {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.setAttribute("aria-pressed", "false");
    cell.setAttribute("aria-label", `아직 만나지 않은 괴물, ${f + 1}째 줄 ${b + 1}째 칸`);
    cell.append(picture(back), picture(front));
    cell.addEventListener("click", () => meet(f, b));
    cells.push(cell);
    grid.append(cell);
  }));
  meet(0, 0, true);

  // 옆으로 밀 것이 있는 폭에서만 말해 주고, 끝에 닿기 전까지 오른쪽을 흐려 이어진다는 것을 보인다.
  const swipe = book.querySelector(".swipe");
  function look() {
    const hidden = grid.scrollWidth - grid.clientWidth;
    swipe.hidden = hidden < 8;
    grid.classList.toggle("more", hidden - grid.scrollLeft >= 8);
  }
  grid.addEventListener("scroll", look, { passive: true });
  new ResizeObserver(look).observe(grid);
})();
