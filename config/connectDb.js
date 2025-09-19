const mongos = require('mongoose');

const connectDb = async () => { 
  try {
    console.log("lets connect");
    const connect = await mongos.connect(process.env.CONNECTION_STRING);
   console.log("database connected", connect.connection.host , connect.connection.name);
   }catch(err){ 
    console.log("database connection failed"); 

    console.log(err); 
    process.exit(1);
  }


 };

 module.exports = connectDb; 
