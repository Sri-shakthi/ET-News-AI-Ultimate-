SELECT users.id FROM holdings 
JOIN articles ON holdings.ticker = ANY(articles.tickers)
WHERE articles.id = [new article id]