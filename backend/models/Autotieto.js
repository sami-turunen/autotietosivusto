import mongoose from "mongoose";

const autotietoSchema = new mongoose.Schema({
  nimi: { type: String, required: true },
  kuvaus: { type: String, required: true },
  vuosimalli: { type: String, required: true },
  vari: { type: String, required: true },
  kuvaUrl: { type: String, required: true },
  mittariLukema: { type: Number, required: true },
  vaihteisto: { type: String, required: true },
  polttoaineTyyppi: { type: String, required: true },
  kommentit: { type: Array, required: true },
});

export default mongoose.model("Autotieto", autotietoSchema);
