import * as ColourService from "../services/colour.service.js";

export async function getColours(req, res) {
  const colours = await ColourService.listColours();
  res.json(colours);
}