class HtmlElement {
  constructor(tagName, closing = false, content = "") {
    this.tagName = tagName;
    this.closing = closing;
    this.content = content;
    this.attributes = [];
    this.styles = [];
    this.children = [];
  }

  setAttribute(name, value) {
    this.attributes.push({ name, value });
  }

  setStyle(name, value) {
    this.styles.push({ name, value });
  }

  appendChild(element) {
    this.children.push(element);
  }

  getHtml() {
    const attrString = this.attributes.map(attr => ` ${attr.name}="${attr.value}"`).join("");
    const styleString = this.styles.length > 0
      ? ` style="${this.styles.map(style => `${style.name}: ${style.value}`).join("; ")}"`
      : "";

    if (this.closing) {
      return `<${this.tagName}${attrString}${styleString} />`;
    }
    const childrenHtml = this.children.map(child => child.getHtml()).join("");
    return `<${this.tagName}${attrString}${styleString}>${this.content}${childrenHtml}</${this.tagName}>`;
  }
}

const wrapper = new HtmlElement("div");
wrapper.setAttribute("id", "wrapper");
wrapper.setStyle("display", "flex");

function createSection() {
  const section = new HtmlElement("div");
  section.setStyle("width", "300px");
  section.setStyle("margin", "10px");

  const h3 = new HtmlElement("h3", false, "What is Lorem Ipsum?");
  const img = new HtmlElement("img", true);
  img.setAttribute("src", "lipsum.jpg");
  img.setAttribute("alt", "Lorem Ipsum");
  img.setStyle("width", "100%");

  const p = new HtmlElement("p", false, `"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."`);
  p.setStyle("text-align", "justify");
  const a = new HtmlElement("a", false, "More...");
  a.setAttribute("href", "https://www.lipsum.com/");
  a.setAttribute("target", "_blank");

  p.appendChild(a);
  section.appendChild(h3);
  section.appendChild(img);
  section.appendChild(p);

  return section;
}

wrapper.appendChild(createSection());
wrapper.appendChild(createSection());
document.body.innerHTML += wrapper.getHtml();

