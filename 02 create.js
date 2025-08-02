//insertOne
db.inventory.insertOne(item: "canvas",qty: 100,tags: ["cotton"],size:{h:28,w:35.5,uom:"abc"})

//insertMany
db.inventory.insertMany([
  {
    item: "canvas",
    qty: 100,
    tags: ["cotton"],
    size: { h: 28, w: 35.5, uom: "cm" }
  },
  {
    item: "journal",
    qty: 25,
    tags: ["blank", "paper"],
    size: { h: 14, w: 21, uom: "cm" }
  },
  {
    item: "mat",
    qty: 85,
    tags: ["gray"],
    size: { h: 27.9, w: 35.5, uom: "cm" }
  },
  {
    item: "mousepad",
    qty: 50,
    tags: ["gaming", "rgb"],
    size: { h: 20, w: 25, uom: "cm" }
  }
])

