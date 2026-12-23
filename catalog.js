// Каталог і умови доставки. Цей файл читають і сторінка, і функція замовлення.
// id, категорія, ціна, стара ціна (для акцій), назви: uk, en, ru, фасування, фото Unsplash, ixid, автор, його логін
globalThis.SHOP = {
  delivery: { minOrder: 300, price: 60, freeFrom: 800 },
  products: [
    ["apple","fruit",39,49,"Яблука","Apples","Яблоки","1 кг","1560806887-1e4cd0b6cbd6","M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8cmVkJTIwYXBwbGVzfGVufDB8fHx8MTc5ODA1NTMzMXwy","Matheus Cenali","cenali"],
    ["banana","fruit",69,0,"Банани","Bananas","Бананы","1 кг","1587132137056-bfbf0166836e","M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8YmFuYW5hc3xlbnwwfHx8fDE3OTgwNTUzMzF8Mg","Mockup Graphics","mockupgraphics"],
    ["orange","fruit",65,85,"Апельсини","Oranges","Апельсины","1 кг","1611080626919-7cf5a9dbab5b","M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8b3JhbmdlcyUyMGZydWl0fGVufDB8fHx8MTc5ODA1NTMzMXwy","Jen Gunter","sweetsimplesunshine"],
    ["tomato","fruit",89,119,"Помідори","Tomatoes","Помидоры","1 кг","1582284540020-8acbe03f4924","M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8dG9tYXRvZXN8ZW58MHx8fHwxNzk4MDU1MzMxfDI","engin akyurt","enginakyurt"],
    ["cucumber","fruit",95,0,"Огірки","Cucumbers","Огурцы","1 кг","1449300079323-02e209d9d3a6","M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8Y3VjdW1iZXJzfGVufDB8fHx8MTc5ODA1NTMzMXwy","Harshal S. Hirve","harshalhirve"],
    ["potato","fruit",22,0,"Картопля","Potatoes","Картофель","1 кг","1518977676601-b53f82aba655","M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8cG90YXRvZXN8ZW58MHx8fHwxNzk4MDU1MzMxfDI","Lars Blankers","lmablankers"],
    ["milk","dairy",46,54,"Молоко 2,5%","Milk 2.5%","Молоко 2,5%","900 мл","1634141510639-d691d86f47be","M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8Z2xhc3MlMjBvZiUyMG1pbGslMjBib3R0bGV8ZW58MHx8fHwxNzk4MDU1MzMxfDI","Ahmadreza Rezaie","ahmdrzarzai"],
    ["cheese","dairy",129,159,"Сир твердий","Hard cheese","Сыр твёрдый","200 г","1683314573422-649a3c6ad784","M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8Y2hlZXNlJTIwYmxvY2t8ZW58MHx8fHwxNzk4MDU1MzMxfDI","David Foodphototasty","phototastyfood"],
    ["butter","dairy",99,0,"Масло вершкове","Butter","Масло сливочное","180 г","1589985270826-4b7bb135bc9d","M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8YnV0dGVyfGVufDB8fHx8MTc5ODA1NTMzMXwy","Sorin Gheorghita","sxtcxtc"],
    ["eggs","dairy",79,0,"Яйця","Eggs","Яйца","10 шт","1498654077810-12c21d4d6dc3","M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8ZWdncyUyMGNhcnRvbnxlbnwwfHx8fDE3OTgwNTUzMzF8Mg","Jakub Kapusnak","foodiesfeed"],
    ["bread","bakery",32,0,"Хліб житній","Rye bread","Хлеб ржаной","500 г","1534620808146-d33bb39128b2","M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8bG9hZiUyMG9mJTIwYnJlYWR8ZW58MHx8fHwxNzk4MDU1MzMxfDI","Louise Lyshøj","louiogbearnaisen"],
    ["croissant","bakery",29,38,"Круасан","Croissant","Круассан","1 шт","1623334044303-241021148842","M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8Y3JvaXNzYW50fGVufDB8fHx8MTc5ODA1NTMzMXwy","Conor Brown","commonboxturtle"],
    ["chicken","meat",169,199,"Куряче філе","Chicken fillet","Куриное филе","1 кг","1642497394469-188b0f4bcae6","M3wxMDE3MjIwfDB8MXxzZWFyY2h8NHx8Y2hpY2tlbiUyMGJyZWFzdCUyMGZpbGxldHxlbnwwfDB8fHwxNzk4MDU1NjY2fDI","Karyna Panchenko","karyna_panchenko"],
    ["sausage","meat",65,0,"Хот-дог","Hot dog","Хот-дог","1 шт","1612392062631-94dd858cba88","MTAxNzIyMHwwfDF8c2VhcmNofDJ8fGhvdCUyMGRvZyUyMGZyYW5rZnVydGVyc3xlbnwwfHx8fDE3OTgwNTUzNDN8Mg","Ball Park Brand","ballparkbrand"],
    ["buckwheat","grocery",49,62,"Гречка","Buckwheat","Гречка","800 г","1613758235306-69cc0a3f614d","M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8YnVja3doZWF0fGVufDB8fHx8MTc5ODA1NTMzMXwy","Łukasz Rawa","lukasz_rawa"],
    ["pasta","grocery",42,0,"Макарони","Pasta","Макароны","500 г","1598720290281-9f26ae6d6f81","M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8ZHJ5JTIwcGFzdGF8ZW58MHx8fHwxNzk4MDU1MzMxfDI","Bozhin Karaivanov","bkaraivanov"],
    ["oil","grocery",189,0,"Олія оливкова","Olive oil","Масло оливковое","500 мл","1552592074-ea7a91b851b3","M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8Y29va2luZyUyMG9pbCUyMGJvdHRsZXxlbnwwfHx8fDE3OTgwNTUzMzF8Mg","jonathan ocampo","johnophoto"],
    ["water","drinks",25,0,"Вода негазована","Still water","Вода без газа","1,5 л","1616118132534-381148898bb4","MTAxNzIyMHwwfDF8c2VhcmNofDJ8fHBsYXN0aWMlMjB3YXRlciUyMGJvdHRsZXxlbnwwfHx8fDE3OTgwNTUzNDN8Mg","charlesdeluvio","charlesdeluvio"],
    ["juice","drinks",58,72,"Сік апельсиновий","Orange juice","Сок апельсиновый","1 л","1600271886742-f049cd451bba","M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8b3JhbmdlJTIwanVpY2UlMjBnbGFzc3xlbnwwfHx8fDE3OTgwNTUzMzF8Mg","ABHISHEK HAJARE","abhishek_hajare"],
    ["chocolate","grocery",55,69,"Шоколад чорний","Dark chocolate","Шоколад чёрный","90 г","1623660053975-cf75a8be0908","M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8Y2hvY29sYXRlJTIwYmFyfGVufDB8fHx8MTc5ODA1NTMzMXwy","Tetiana Bykovets","tetiana_bykovets"]
  ].map(([id, cat, price, old, uk, en, ru, unit, photo, ixid, author, user]) => ({
    id, cat, price, old, name: { uk, en, ru }, unit, author, user,
    image: `https://images.unsplash.com/photo-${photo}?ixid=${ixid}&ixlib=rb-4.1.0&w=480&h=360&fit=crop&q=75&fm=jpg`
  }))
};
