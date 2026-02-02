import { app } from "./src/app.js";
import { Dbconnect } from "./src/db/index.js";

Dbconnect()
  .then(() => {
    app.listen(3000, () => console.log("App listening on port 3000"));
  })
  .catch((error) => {
    console.log(error);
  });
