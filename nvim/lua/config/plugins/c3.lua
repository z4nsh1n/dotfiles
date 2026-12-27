vim.pack.add ({
  -- {src="https://github.com/Airbus5717/c3.vim",},
  -- {src="https://www.github.com/wstucco/c3.nvim"},
  {src="https://github.com/ManuLinares/nvim-c3"},
})
require("c3").setup({
  lsp = {
    enable = true,
    cmd = "c3ls",
    version = "latest",
  },
  highlighting = {
    enable_treesitter = true,
  }
})
