const layouts = {
    option1:`
        "nav nav nav"
        "header header header"
        "aside main section"
        "footer footer footer"
        `,
    option2:`
        "nav nav nav"
        "aside header header"
        "aside main section"
        "aside footer footer"
        `,
    option3:`
        "nav nav nav"
        "header header header"
        "aside main section"
        "aside footer section"
        `,
    option4:`
        "nav nav nav"
        "header header header"
        "main main section"
        "footer aside section"
        `,
    option5:`
        "nav nav nav"
        "header header header"
        "main main aside"
        "section section footer"
        `
};

const links = document.querySelectorAll("nav a[data-layout]");

links.forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();

        const layoutEscolhido = link.dataset.layout;
        const novoTemplate = layouts[layoutEscolhido];

        if (novoTemplate) {
            document.body.style.gridTemplateAreas = novoTemplate;
        }
    });
});