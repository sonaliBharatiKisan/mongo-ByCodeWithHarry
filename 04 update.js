db.inventory.update(
  { 
    $or: [
      { size: 20 }, 
      { qty: 40 }
    ] 
  },
  { 
    $set: { status: "updated" } 
  },
  { 
    upsert: false,        // do not insert if no match
    multi: true           // update all matching documents
  }
)


///update many
db.collection.updateMany(
   <filter>,
   <update>,
   {
     upsert: <boolean>,
     writeConcern: <document>,
     collation: <document>,
     arrayFilters: [ <filterdocument1>, ... ],
     hint:  <document|string>,
     let: <document>
   }
)


db.collection.replaceOne(
   <filter>,
   <replacement>,
   {
      upsert: <boolean>,
      writeConcern: <document>,
      collation: <document>,
      hint: <document|string>,
      sort: <document>
   }
)