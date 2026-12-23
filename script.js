class TextEditor {
    constructor() {
        this.toolbar = document.getElementById("toolbar");
        this.editor = document.getElementById("editor");

        this.addEvents();
    }

    addEvents() {
        this.toolbar.addEventListener("click", (event) => {
            const action = event.target.dataset.action;

            if (action) {
                this.formatText(action);
            }
        });

        this.toolbar.addEventListener("change", (event) => {
            if (event.target.id === "fontSelect") {
                this.editor.style.fontFamily = event.target.value;
            }

            if (event.target.id === "sizeSelect") {
                this.editor.style.fontSize = event.target.value + "px";
            }

            if (event.target.id === "colorPicker") {
                this.editor.style.color = event.target.value;
            }
        });
    }

    formatText(action) {
        if (action === "bold") {
            if (this.editor.style.fontWeight === "bold") {
                this.editor.style.fontWeight = "normal";
            } else {
                this.editor.style.fontWeight = "bold";
            }
        }

        if (action === "italic") {
            if (this.editor.style.fontStyle === "italic") {
                this.editor.style.fontStyle = "normal";
            } else {
                this.editor.style.fontStyle = "italic";
            }
        }

        if (action === "underline") {
            if (this.editor.style.textDecoration === "underline") {
                this.editor.style.textDecoration = "none";
            } else {
                this.editor.style.textDecoration = "underline";
            }
        }

        if (action === "upper") {
            this.editor.style.textTransform = "uppercase";
        }

        if (action === "lower") {
            this.editor.style.textTransform = "lowercase";
        }
    }
}

const textEditor = new TextEditor();
