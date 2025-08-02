db.inventory.find().limit(1);

db.inventory.find().sort({qty:-1 })//sorting in the decending

db.inventory.find().skip({qty:-1 })
//skip first 1 document

db.inventory.find().limit(1)
//concept of pagination---limiting the output
db.inventory.find().skip(0).limit(10)
///operators in mongo not teach but do it

// aggregation pipeline

  