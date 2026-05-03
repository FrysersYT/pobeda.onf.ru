/**
 * @typedef {Object} MapArea
 * @property {string} address - Address (e.g. "191119 г. Cанкт-Петербург, ул. Марата, д.82, лит. А")
 * @property {string} code - Area code (e.g. "RU-SPE")
 * @property {HTMLElement} el - SVG.path element
 * @property {string} name - Area name (e.g. "Санкт-Петербург")
 * @property {string} phone - Phone number (e.g. "+7 (812) 309-00-00")
 */

/**
 * @typedef {Object.<string, MapDomItem>} MapDom
 */

/**
 * @typedef {Object} MapDomItem
 * @property {string} display - Display style for visible state (e.g. "block" or "flex")
 * @property {HTMLElement} el - DOM element
 */

/**
 * @typedef {Object} MapDomRequirement
 * @property {string} display - Display style for visible state (e.g. "block" or "flex")
 * @property {string} selector - DOM selector (e.g. "#map-areas")
 */

/**
 * @typedef {Array.<MapDtoItem>} MapDto
 */

/**
 * @typedef {Object} MapDtoItem
 * @property {Array.<MapDtoItemAddress>} adresses - not addresses (w/ typo)
 * @property {string} code - Area code (e.g. "RU-SPE")
 * @property {string} name - Area name (e.g. "Санкт-Петербург")
 */

/**
 * @typedef {Object} MapDtoItemAddress
 * @property {string} name - Address (e.g. "191119 г. Cанкт-Петербург, ул. Марата, д.82, лит. А")
 * @property {string} phone - Phone number (e.g. "+7 (812) 309-00-00")
 */

(function (ns) {
  /**
   * @param {Object.<string, MapDomRequirement>} domRequirements
   * @returns {MapDom|null}
   */
  ns.setupDom = (domRequirements) => {
    const dom = {};
    const domKeys = Object.keys(domRequirements);
    for (let domKey of domKeys) {
      const el = document.querySelector(domRequirements[domKey].selector);
      if (!el) {
        return null;
      }

      const display = domRequirements[domKey].display || null;
      dom[domKey] = { display, el };
    }

    return dom;
  };

  /**
   * @param {MapDomItem} domItem
   * @param {boolean} enabled
   */
  ns.toggleDisplay = (domItem, enabled) => {
    domItem.display &&
      (domItem.el.style.display = enabled ? domItem.display : "none");
  };

  /**
   * @param {string} url
   * @returns {Promise<MapDto|null>}
   */
  ns.fetchData = async (url) => {
    try {
      const response = await fetch(url);
      return response.status === 200 ? await response.json() : null;
    } catch (e) {
      console.error(e);
      return null;
    }
  };

  /**
   * Enriches the map areas from Dom with the data from the DTO.
   * @param {MapDto} data
   * @param {HTMLElement} mapDom
   * @returns {MapArea[]}
   */
  ns.setupAreas = (data, mapDom) =>
    [...mapDom.querySelectorAll("[data-code]")]
      .map((el) => ({
        code: el.dataset.code,
        dataItem: data.find((item) => item.code === el.dataset.code),
        el,
      }))
      .filter(({ dataItem }) => dataItem)
      .map(({ code, dataItem, el }) => {
        const { adresses: addresses = [], name } = dataItem;
        const { address = "", phone = "" } = addresses.reduce(
          (acc, cur) => ({
            ...acc,
            address: `${acc.address ? acc.address + "; " : ""}${cur.name}`,
            phone: `${acc.phone ? acc.phone + "; " : ""}${cur.phone}`,
          }),
          {}
        );

        return {
          address,
          code,
          el,
          name,
          phone,
        };
      });

  /**
   * @param {MouseEvent} event
   * @param {HTMLElement} tooltipDom
   * @param {string} html
   */
  ns.updateTooltip = (event, tooltipDom, html) => {
    tooltipDom.innerHTML = html;
    tooltipDom.style.left = `${event.pageX + 10}px`;
    tooltipDom.style.top = `${event.pageY + 10}px`;
  };

  ns.Canvas = class {
    /**
     * @typedef {Object} MapCanvasConstructorProps
     * @property {MapArea[]} areas
     * @property {Function} clickCallback
     * @property {Function} mouseEnterCallback
     * @property {Function} mouseLeaveCallback
     */

    /**
     * @param {MapCanvasConstructorProps} props
     */
    constructor(props) {
      this.props = props;

      /**
       * @type {MapArea|null}
       */
      this.selectedArea = null;

      this.props.areas.forEach((area) => {
        area.el.addEventListener("click", (event) => this.onClick(area, event));

        area.el.addEventListener("mouseenter", (event) =>
          this.onMouseEnter(area, event)
        );

        area.el.addEventListener("mouseleave", (event) =>
          this.onMouseLeave(area, event)
        );
      });
    }

    /**
     * @param {MapArea} area
     * @param {boolean} selected
     */
    rerenderArea(area, selected) {
      selected && (this.selectedArea = area);
      area.el.classList.toggle("selected", selected);
    }

    resetAreas() {
      this.selectedArea = null;
      this.props.areas.forEach((area) => this.rerenderArea(area, false));
    }

    /**
     * @param {MapArea} ctx
     * @param {MouseEvent} event
     * @param {boolean=} withoutCallback
     */
    onClick(ctx, event, withoutCallback) {
      !withoutCallback && this.props.clickCallback.call(ctx, event);
      if (this.selectedArea === ctx) {
        return;
      }

      this.resetAreas();
      this.rerenderArea(ctx, true);
    }

    /**
     * @param {MapArea} ctx
     * @param {MouseEvent} event
     * @param {boolean=} withoutCallback
     */
    onMouseEnter(ctx, event, withoutCallback) {
      ctx.el.classList.toggle("hovered", true);
      !withoutCallback && this.props.mouseEnterCallback.call(ctx, event);
    }

    /**
     * @param {MapArea} ctx
     * @param {MouseEvent} event
     * @param {boolean=} withoutCallback
     */
    onMouseLeave(ctx, event, withoutCallback) {
      ctx.el.classList.toggle("hovered", false);
      !withoutCallback && this.props.mouseLeaveCallback.call(ctx, event);
    }
  };

  ns.Selector = class {
    /**
     * @typedef {Object} MapSelectorConstructorProps
     * @property {MapArea[]} areas
     * @property {Function} clickCallback
     * @property {MapDomItem} listDomItem
     * @property {Function} mouseEnterCallback
     * @property {Function} mouseLeaveCallback
     * @property {Function} resetAreas
     * @property {MapDomItem} searchBarDomItem
     * @property {MapDomItem} selectionDomItem
     */

    /**
     * @param {MapSelectorConstructorProps} props
     */
    constructor(props) {
      this.props = props;

      /**
       * @type {MapArea|null}
       */
      this.selectedArea = null;

      this.dict = this.setupList();
      this.setupSearchBar();
    }

    /**
     * @param {MapArea} area
     * @returns {HTMLLIElement}
     */
    createListItem(area) {
      const item = document.createElement("li");
      item.innerText = area.name;

      item.addEventListener("click", (event) => {
        this.onClick(area, event);
      });

      item.addEventListener("mouseenter", (event) =>
        this.onMouseEnter(area, event)
      );

      item.addEventListener("mouseleave", (event) =>
        this.onMouseLeave(area, event)
      );

      return item;
    }

    /**
     * @returns {MapDom}
     */
    setupList() {
      return this.props.areas
        .sort((a, b) => a.name.localeCompare(b.name))
        .reduce((acc, area) => {
          const el = this.createListItem(area);
          this.props.listDomItem.el.appendChild(el);
          acc[area.code] = { display: "block", el };
          return acc;
        }, {});
    }

    resetList() {
      this.props.resetAreas();
      this.selectedArea = null;
      Object.keys(this.dict).forEach((code) => {
        window.mapNameSpace.toggleDisplay(this.dict[code], true);
      });
    }

    /**
     * @param {string} searchedString
     */
    updateList(searchedString) {
      this.resetList();
      if (!searchedString) {
        return;
      }

      const searchedStringUpper = searchedString.toUpperCase();
      Object.keys(this.dict).forEach((code) => {
        const { el } = this.dict[code];
        if (!el.innerText.toUpperCase().includes(searchedStringUpper)) {
          window.mapNameSpace.toggleDisplay(this.dict[code], false);
        }
      });
    }

    setupSearchBar() {
      this.props.searchBarDomItem.el.addEventListener("keyup", (event) => {
        this.updateList(event.target.value || "");
        window.mapNameSpace.toggleDisplay(this.props.selectionDomItem, false);
        window.mapNameSpace.toggleDisplay(this.props.listDomItem, true);
      });

      this.props.searchBarDomItem.el.addEventListener("focus", () => {
        window.mapNameSpace.toggleDisplay(this.props.selectionDomItem, false);
        window.mapNameSpace.toggleDisplay(this.props.listDomItem, true);
      });
    }

    /**
     * @param {MapArea} selectedArea
     * @param {HTMLElement} selectionDom
     */
    static updateSelection({ selectedArea, selectionDom }) {
      if (!selectedArea) {
        selectionDom.innerHTML = "";
        return;
      }

      const address = selectedArea.address
        ? `Адрес: ${selectedArea.address}`
        : "";

      const phone = selectedArea.phone
        ? `<br />Телефон: ${selectedArea.phone}`
        : "";

      selectionDom.innerHTML = address + phone;
    }

    /**
     * @param {MapArea} ctx
     * @param {MouseEvent} event
     */
    onClick(ctx, event) {
      this.updateList("");
      this.props.clickCallback.call(ctx, event);

      if (this.selectedArea === ctx) {
        return;
      }

      this.props.searchBarDomItem.el.value = "";
      this.selectedArea = ctx; // should be after updateList
      window.mapNameSpace.toggleDisplay(this.props.listDomItem, false);
      window.mapNameSpace.Selector.updateSelection({
        selectedArea: this.selectedArea,
        selectionDom: this.props.selectionDomItem.el,
      });

      window.mapNameSpace.toggleDisplay(this.props.selectionDomItem, true);
    }

    /**
     * @param {MapArea} ctx
     * @param {MouseEvent} event
     */
    onMouseEnter(ctx, event) {
      this.props.mouseEnterCallback.call(ctx, event);
    }

    /**
     * @param {MapArea} ctx
     * @param {MouseEvent} event
     */
    onMouseLeave(ctx, event) {
      this.props.mouseLeaveCallback.call(ctx, event);
    }
  };
})((window.mapNameSpace = window.mapNameSpace || {}));

window.addEventListener("load", async function () {
  const domNames = {
    canvas: "canvas",
    list: "list",
    searchBar: "searchBar",
    selection: "selection",
    tooltip: "tooltip",
  };

  /**
   * @type {Object.<string, MapDomRequirement>}
   */
  const domRequirements = {
    [domNames.canvas]: { selector: "#areas__canvas" },
    [domNames.list]: { selector: "#areas__list", display: "flex" },
    [domNames.searchBar]: { selector: "#areas__searchbar" },
    [domNames.selection]: { selector: "#areas__selection", display: "block" },
    [domNames.tooltip]: { selector: "#areas__tooltip", display: "flex" },
  };

  /**
   * @type {MapDom|null}
   */
  const dom = window.mapNameSpace.setupDom(domRequirements);
  if (!dom) {
    return;
  }

  /**
   * @type {MapDto|null}
   */
  const data = await window.mapNameSpace.fetchData("api/regions/getJson");
  if (!data) {
    return;
  }

  /**
   * @type {MapArea[]}
   */
  const areas = window.mapNameSpace.setupAreas(data, dom[domNames.canvas].el);

  const canvas = new window.mapNameSpace.Canvas({
    areas,
    clickCallback() {
      window.mapNameSpace.Selector.updateSelection({
        selectedArea: this,
        selectionDom: dom[domNames.selection].el,
      });

      window.mapNameSpace.toggleDisplay(dom[domNames.selection], true);
    },
    mouseEnterCallback(event) {
      window.mapNameSpace.updateTooltip(
        event,
        dom[domNames.tooltip].el,
        this.name
      );

      window.mapNameSpace.toggleDisplay(dom[domNames.tooltip], true);
    },
    mouseLeaveCallback(event) {
      window.mapNameSpace.toggleDisplay(dom[domNames.tooltip], false);
      window.mapNameSpace.updateTooltip(event, dom[domNames.tooltip].el, "");
    },
  });

  new window.mapNameSpace.Selector({
    areas,
    clickCallback(event) {
      canvas.resetAreas();
      canvas.rerenderArea(this, true);
      canvas.onMouseLeave(this, event, true);
    },
    listDomItem: dom[domNames.list],
    mouseEnterCallback(event) {
      canvas.onMouseEnter(this, event, true);
    },
    mouseLeaveCallback(event) {
      canvas.onMouseLeave(this, event, true);
    },
    resetAreas: canvas.resetAreas.bind(canvas),
    searchBarDomItem: dom[domNames.searchBar],
    selectionDomItem: dom[domNames.selection],
  });
});
