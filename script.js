// Função auxiliar segura para injetar widgets do TradingView
function injetarWidgetDinamico(containerId, urlScript, configJson) {
    const container = document.getElementById(containerId);
    
    // Recria a sub-caixa necessária para os widgets de notícias e guia
    container.innerHTML = '<div class="tradingview-widget-container__widget"></div>';

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = urlScript;
    script.async = true;
    script.innerHTML = JSON.stringify(configJson);
    
    container.appendChild(script);
}

function atualizarDashboard() {
    const seletor = document.getElementById("seletor-ativo");
    const ativoEscolhido = seletor.value;
    const temaEscolhido = document.getElementById("seletor-tema").value;
    const nomeAtivo = seletor.options[seletor.selectedIndex].text;

    // 1. Atualiza Textos e Tema
    document.getElementById("titulo-grafico").innerText = "Gráfico - " + nomeAtivo;
    document.getElementById("titulo-guia").innerText = "Guia Técnico - " + nomeAtivo;

    if (temaEscolhido === 'dark') {
        document.body.classList.add('tema-escuro');
    } else {
        document.body.classList.remove('tema-escuro');
    } 

    // 2. Gráfico Principal (Lado Esquerdo)
    document.getElementById("grafico-container").innerHTML = '<div id="tv_chart"></div>';
    new TradingView.widget({
        "width": "100%",
        "height": 600, 
        "symbol": ativoEscolhido,
        "interval": "D",
        "timezone": "America/Sao_Paulo",
        "theme": temaEscolhido,
        "style": "1",
        "locale": "br",
        "enable_publishing": false,
        "container_id": "tv_chart"
    });

    // 3. Guia de Investimentos (Análise Técnica)
    injetarWidgetDinamico(
        "guia-container",
        "https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js",
        {
            "interval": "1D", 
            "width": "100%",
            "isTransparent": true,
            "height": 400, 
            "symbol": ativoEscolhido,
            "showIntervalTabs": true,
            "displayMode": "single",
            "locale": "br",
            "colorTheme": temaEscolhido
        }
    );

    // 4. Notícias Globais (Mercado Geral em Inglês para não travar)
    injetarWidgetDinamico(
        "noticias-container",
        "https://s3.tradingview.com/external-embedding/embed-widget-timeline.js",
        {
            "feedMode": "market", 
            "market": "stock",    
            "isTransparent": true,
            "displayMode": "regular",
            "width": "100%",
            "height": 400,
            "colorTheme": temaEscolhido,
            "locale": "en"        
        }
    );
}

// Inicia automaticamente quando a página abre
window.onload = atualizarDashboard;