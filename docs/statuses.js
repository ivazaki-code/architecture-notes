(function () {
  "use strict";

  var statuses = {
    "key-objects": {
      status: { text: "на согласовании", tone: "wip" },
      application: { text: "применяется", tone: "ok" }
    },
    "code-quality-criteria": {
      status: { text: "в проработке", tone: "wip" },
      application: { text: "применяется", tone: "ok" }
    },
    "methodology": {
      status: { text: "в проработке", tone: "wip" },
      application: { text: "не применяется", tone: "off" }
    },
    "db-normalization": {
      status: { text: "в проработке", tone: "wip" },
      application: { text: "применяется", tone: "ok" }
    }
  };

  window.ARCH_NOTES_STATUSES = statuses;

  function createValue(item) {
    var value = document.createElement("span");
    value.className = "v v-" + (item.tone || "off");
    value.textContent = item.text;
    return value;
  }

  function renderPageBar(container, entry) {
    container.textContent = "";
    [
      ["Статус", entry.status],
      ["Применение", entry.application]
    ].forEach(function (pair) {
      var item = document.createElement("span");
      item.className = "statusbar-item";

      var label = document.createElement("span");
      label.className = "k";
      label.textContent = pair[0];

      item.appendChild(label);
      item.appendChild(createValue(pair[1]));
      container.appendChild(item);
    });
  }

  function renderCard(card, entry) {
    var block = document.createElement("div");
    block.className = "card-status";
    block.setAttribute("aria-label", "Статус и применение");

    [
      ["Статус", entry.status],
      ["Применение", entry.application]
    ].forEach(function (pair) {
      var item = document.createElement("span");
      item.className = "card-status-item";

      var label = document.createElement("span");
      label.className = "card-status-k";
      label.textContent = pair[0];

      item.appendChild(label);
      item.appendChild(createValue(pair[1]));
      block.appendChild(item);
    });

    var anchor = card.querySelector(".tags, .card-go");
    if (anchor) {
      card.insertBefore(block, anchor);
    } else {
      card.appendChild(block);
    }
  }

  function render() {
    var nodes = document.querySelectorAll("[data-status-key]");
    Array.prototype.forEach.call(nodes, function (node) {
      var key = node.getAttribute("data-status-key");
      var entry = statuses[key];
      if (!entry) return;

      if (node.classList.contains("statusbar")) {
        renderPageBar(node, entry);
      } else if (node.classList.contains("card")) {
        renderCard(node, entry);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
