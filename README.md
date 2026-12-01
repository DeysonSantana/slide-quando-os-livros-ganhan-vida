# 🎭 Quando os Livros Ganham Vida: O Musical — Versão 3 (Integrado & Coeso)

A **Versão 3** une imagem, texto e vídeo em um **único Canvas Mestre 16:9 coeso**, mantendo as **Versões 1 e 2 totalmente preservadas**.

## ⚠️ Sobre o Erro 153 do YouTube ao abrir por arquivo (`file://`)

Quando um arquivo `.html` é aberto diretamente pelo caminho `file:///...` no computador, os navegadores **não enviam cabeçalho `Referer`** e o YouTube bloqueia o player incorporado com **Erro 153**.

### Como evitar o Erro 153 e tocar os vídeos sem falhas:
1. **Opção Recomendada (YouTube Incorporado Direto Dentro dos Slides):**  
   Execute o lançador **`Abrir_Apresentacao_v3_Com_Videos.sh`** (na sua pasta inicial), ou **`iniciar_v3.sh`** (Linux) / **`iniciar_v3.bat`** (Windows), ou rode `python3 -m http.server 8090` na pasta e abra `http://localhost:8090`.
2. **Opção Offline (Arquivo `.MP4` no Teatro):**  
   Se abrir o arquivo portátil `Quando_os_Livros_Ganham_Vida_v3_Integrado.html` direto em `file://`, você tem duas opções livres de erro no próprio slide:
   - **`▶ Assistir em Janela Limpa do YouTube`** (abre o vídeo limpo sem Erro 153), ou
   - **`📁 Carregar .MP4 Offline no Slide`** (toca o arquivo `.mp4` nativamente dentro do slide sem precisar de internet).
3. **Trocar Link de Qualquer Vídeo:**  
   No **Painel da Cabine (`O`)**, clique no botão **`🔗`** ao lado do vídeo desejado para colar outro link do YouTube diretamente.

---

## ⌨️ Atalhos de Teclado

| Tecla | Ação |
| :--- | :--- |
| **`→` / `Espaço` / `PageDown`** | Próximo slide |
| **`←` / `PageUp`** | Slide anterior |
| **`V`** | Alternar **`🖼️ Arte`** ↔ **`🎬 Vídeo`** integrado no slide atual |
| **`E`** | Expandir vídeo para 100% do slide (modo cinema) / voltar |
| **`L`** | Alternar Layout (**Coeso** ↔ **Cinema**) |
| **`N`** | Destacar / revelar próxima frase complementar |
| **`+` / `-`** | Aumentar ou diminuir tamanho do texto |
| **`D`** | Abrir/Fechar **Painel Didático Interativo** |
| **`O`** | Abrir/Fechar **Painel da Cabine** (cronômetro 2:14 / 4:00, links e `.MP4`) |
| **`C`** / **`B`** | **Cortinas Teatrais** / **Blackout** |
| **`G` ou `M`** | **Mapa Visual das 19 Cenas** |
| **`F`** / **`A`** | **Tela Cheia** / **Partículas Mágicas** |
