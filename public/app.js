const evidenceCards = [
      {
        id:"c1",
        text:"完善停车场、公厕、指示牌",
        factor:"基础设施"
      },
      {
        id:"c2",
        text:"开通交通旅游专线",
        factor:"交通"
      },
      {
        id:"c3",
        text:"政府推进绿色发展和茶旅融合",
        factor:"政策"
      },
      {
        id:"c4",
        text:"生态茶品质提升，消费者认可度高",
        factor:"市场"
      },
      {
        id:"c5",
        text:"游茶园、品茶香、学茶道、尝茶食、住茶宿",
        factor:"旅游文化"
      }
    ];

    let selectedCard = null;

    function createCard(card){
      const div = document.createElement("div");
      div.className = "evidence-card";
      div.draggable = true;
      div.dataset.id = card.id;
      div.dataset.factor = card.factor;
      div.textContent = card.text;

      div.addEventListener("click", () => {
        document.querySelectorAll(".evidence-card").forEach(c => c.classList.remove("selected"));
        selectedCard = div;
        div.classList.add("selected");
      });

      div.addEventListener("dragstart", event => {
        event.dataTransfer.setData("text/plain", card.id);
        selectedCard = div;
      });

      return div;
    }

    function renderCards(){
      const bank = document.getElementById("cardBank");
      bank.innerHTML = "";
      evidenceCards.forEach(card => bank.appendChild(createCard(card)));
      document.querySelectorAll(".factor-box").forEach(box => {
        box.querySelectorAll(".evidence-card").forEach(c => c.remove());
        ensureHint(box);
      });
      selectedCard = null;
      document.getElementById("result").className = "result";
      document.getElementById("result").innerHTML = "";
    }

    function ensureHint(box){
      let hint = box.querySelector(".empty-hint");
      const hasCard = box.querySelector(".evidence-card");
      if(hasCard && hint){
        hint.style.display = "none";
      }else if(hint){
        hint.style.display = "block";
      }
    }

    function setupDrop(){
      document.querySelectorAll(".factor-box").forEach(box => {
        box.addEventListener("dragover", event => {
          event.preventDefault();
          box.classList.add("over");
        });
        box.addEventListener("dragleave", () => box.classList.remove("over"));
        box.addEventListener("drop", event => {
          event.preventDefault();
          box.classList.remove("over");
          const id = event.dataTransfer.getData("text/plain");
          const cardEl = document.querySelector(`.evidence-card[data-id="${id}"]`);
          if(cardEl){
            box.appendChild(cardEl);
            cardEl.classList.remove("selected");
            selectedCard = null;
            refreshHints();
          }
        });
        box.addEventListener("click", () => {
          if(selectedCard){
            box.appendChild(selectedCard);
            selectedCard.classList.remove("selected");
            selectedCard = null;
            refreshHints();
          }
        });
      });

      const bank = document.getElementById("cardBank");
      bank.addEventListener("dragover", event => event.preventDefault());
      bank.addEventListener("drop", event => {
        event.preventDefault();
        const id = event.dataTransfer.getData("text/plain");
        const cardEl = document.querySelector(`.evidence-card[data-id="${id}"]`);
        if(cardEl){
          bank.appendChild(cardEl);
          refreshHints();
        }
      });
    }

    function refreshHints(){
      document.querySelectorAll(".factor-box").forEach(ensureHint);
    }

    function autoFill(){
      evidenceCards.forEach(card => {
        const cardEl = document.querySelector(`.evidence-card[data-id="${card.id}"]`);
        const box = document.querySelector(`.factor-box[data-factor="${card.factor}"]`);
        box.appendChild(cardEl);
      });
      refreshHints();
    }

    function resetTask(){
      renderCards();
      document.getElementById("studentName").value = "";
      document.getElementById("studentClass").value = "";
      document.getElementById("studentGroup").value = "";
    }

    function submitAnswer(){
      let correct = 0;
      const rows = [];
      document.querySelectorAll(".evidence-card").forEach(card => {
        const parentBox = card.closest(".factor-box");
        const selectedFactor = parentBox ? parentBox.dataset.factor : "未配对";
        const correctFactor = card.dataset.factor;
        const isCorrect = selectedFactor === correctFactor;
        if(isCorrect) correct++;
        card.classList.remove("correct","wrong");
        card.classList.add(isCorrect ? "correct" : "wrong");
        rows.push({
          text: card.textContent,
          selectedFactor,
          correctFactor,
          isCorrect
        });
      });

      const score = correct * 2;
      const level = score === 10 ? "优秀" : score >= 8 ? "良好" : score >= 6 ? "合格" : "需加强";

      const result = document.getElementById("result");
      result.className = "result show";
      result.innerHTML = `
        <div class="section-title">
          <div>
            <h2>提交成功</h2>
            <p class="muted">${escapeHTML(document.getElementById("studentName").value || "未填写姓名")}｜${escapeHTML(document.getElementById("studentClass").value || "未填写班级")}｜${escapeHTML(document.getElementById("studentGroup").value || "未填写小组")}</p>
          </div>
          <div class="score-large">${score}</div>
        </div>

        <div class="score-detail">
          <div class="score-card"><span>正确配对</span><b>${correct}/5</b></div>
          <div class="score-card"><span>得分</span><b>${score}/10</b></div>
          <div class="score-card"><span>等级</span><b>${level}</b></div>
        </div>

        <div class="tip">
          <b>反馈：</b>社会经济因素推动茶产业从单一种植走向茶旅融合和综合发展。
          ${score < 10 ? "请根据下方正确答案再次检查“政策、旅游文化、基础设施、交通、市场”的含义。" : "你的配对全部正确，能够准确识别推动茶园发展的主要社会经济因素。"}
        </div>

        <h3 style="margin:18px 0 8px;color:#173d28;">正确答案</h3>
        <table class="answer-table">
          <thead>
            <tr>
              <th>材料证据</th>
              <th>你的配对</th>
              <th>正确因素</th>
              <th>结果</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(row => `
              <tr>
                <td>${escapeHTML(row.text)}</td>
                <td>${escapeHTML(row.selectedFactor)}</td>
                <td>${escapeHTML(row.correctFactor)}</td>
                <td>${row.isCorrect ? "正确" : "需修改"}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `;
      result.scrollIntoView({behavior:"smooth", block:"start"});
    }

    function escapeHTML(str){
      return String(str).replace(/[&<>"']/g, s => ({
        "&":"&amp;",
        "<":"&lt;",
        ">":"&gt;",
        '"':"&quot;",
        "'":"&#39;"
      }[s]));
    }

    renderCards();
    setupDrop();
