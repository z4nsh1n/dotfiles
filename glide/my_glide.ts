glide.keymaps.set("normal", "<A-h>", "tab_prev");
glide.keymaps.set("normal", "<A-l>", "tab_next");
glide.keymaps.set("normal", "<S-h>", "back");
glide.keymaps.set("normal", "<S-l>", "forward");
glide.keymaps.set("normal", "U", "tab_reopen");
glide.keymaps.set("normal", "D", "tab_close");
glide.keymaps.set("normal", "T", "tab 0");
glide.keymaps.set('normal', 'F', ({tab_id}) => {
    glide.hints.show({
        // selector: '[href]',
        async action({ content }) {
            const href = await content.execute((target) => (target as HTMLAnchorElement).href);
            await browser.tabs.create({ url: href, active: false });
        },

    });
});

glide.keymaps.set(
  "command",
  "<c-j>",
  "commandline_focus_next",
);
glide.keymaps.set(
  "command",
  "<c-k>",
  "commandline_focus_back",
);

glide.o.hint_size = "15px";
glide.addons.install("https://addons.mozilla.org/firefox/downloads/file/4638146/darkreader-4.9.118.xpi");
glide.addons.install("https://addons.mozilla.org/firefox/downloads/file/4647058/tab_numbs_infinite_numbering-0.4.0.xpi");

