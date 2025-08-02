db.inventory.find()---all document fetching
db.inventory.find({qty:90})---only collection with qty-90;

db.inventory.find({
  status:{size:[50]}
})

db.inventory.find({size:{$:[50,30]}})


Employees> db.inventory.find()
[
  {
    _id: ObjectId('688dfe0329bf1fcabc16c9b6'),
    item: 'canvas',
    qty: 100,
    tags: [ 'cotton' ],
    size: { h: 28, w: 35.5, uom: 'cm' }
  },
  {
    _id: ObjectId('688dfe0329bf1fcabc16c9b7'),
    item: 'journal',
    qty: 25,
    tags: [ 'blank', 'paper' ],
    size: { h: 14, w: 21, uom: 'cm' }
  },
  {
    _id: ObjectId('688dfe0329bf1fcabc16c9b8'),
    item: 'mat',
    qty: 85,
    tags: [ 'gray' ],
    size: { h: 27.9, w: 35.5, uom: 'cm' }
  },
  {
    _id: ObjectId('688dfe0329bf1fcabc16c9b9'),
    item: 'mousepad',
    qty: 50,
    tags: [ 'gaming', 'rgb' ],
    size: { h: 20, w: 25, uom: 'cm' }
  }
]
Employees> db.inventory.find({qty:50})
[
  {
    _id: ObjectId('688dfe0329bf1fcabc16c9b9'),
    item: 'mousepad',
    qty: 50,
    tags: [ 'gaming', 'rgb' ],
    size: { h: 20, w: 25, uom: 'cm' }
  }
]
Employees> db.inventory.find({qty:50})
[
  {
    _id: ObjectId('688dfe0329bf1fcabc16c9b9'),
    item: 'mousepad',
    qty: 50,
    tags: [ 'gaming', 'rgb' ],
    size: { h: 20, w: 25, uom: 'cm' }
  }
]
Employees> db.inventory.find({size{h:20}})
Uncaught:
SyntaxError: Unexpected token, expected "," (1:23)

> 1 | db.inventory.find({size{h:20}})
    |                        ^
  2 |

Employees> db.inventory.find({size:[h:20]})
Uncaught:
SyntaxError: Unexpected token, expected "," (1:26)

> 1 | db.inventory.find({size:[h:20]})
    |                           ^
  2 |

Employees> db.inventory.find({size:{h:[20]}})

Employees> db.inventory.find({ "size.h": 20 })
[
  {
    _id: ObjectId('688dfe0329bf1fcabc16c9b9'),
    item: 'mousepad',
    qty: 50,
    tags: [ 'gaming', 'rgb' ],
    size: { h: 20, w: 25, uom: 'cm' }
  }
]
Employees> db.inventory.find({size:{$:[50,20]}})
MongoServerError[BadValue]: unknown operator: $
Employees> db.inventory.find({size:{h:[50,30]}})

Employees> db.inventory.find({tags:{$in:['gaming','red']}})
[
  {
    _id: ObjectId('688dfe0329bf1fcabc16c9b9'),
    item: 'mousepad',
    qty: 50,
    tags: [ 'gaming', 'rgb' ],
    size: { h: 20, w: 25, uom: 'cm' }
  }
]///this was for AND



//or
db.inventory.find({
  $or: [
    { size: 20 },
    { qty: 40 }
  ]
})



Employees> db.inventory.find({ $or: [ { tags:"gaming" }, { qty: 40 }] })
[
  {
    _id: ObjectId('688dfe0329bf1fcabc16c9b9'),
    item: 'mousepad',
    qty: 50,
    tags: [ 'gaming', 'rgb' ],
    size: { h: 20, w: 25, uom: 'cm' }
  }
]
Employees>
