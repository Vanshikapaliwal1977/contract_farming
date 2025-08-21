import express from 'express';
import Contract from '../models/Contract.js';

const router = express.Router();

// Create a new contract
router.post('/', async (req, res) => {
  try {
    const contract = new Contract(req.body);
    await contract.save();
    res.status(201).send(contract);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

// Get all contracts
router.get('/', async (req, res) => {
  try {
    const contracts = await Contract.find();
    res.send(contracts);
  } catch (error) {
    res.status(500).send({ error: "Error fetching contracts" });
  }
});

// Get single contract by ID
router.get('/:id', async (req, res) => {
  try {
    const contract = await Contract.findById(req.params.id);
    if (!contract) return res.status(404).send({ error: "Contract not found" });
    res.send(contract);
  } catch (error) {
    res.status(500).send({ error: "Error fetching contract" });
  }
});

// Delete a contract
router.delete('/:id', async (req, res) => {
  try {
    const contract = await Contract.findByIdAndDelete(req.params.id);
    if (!contract) return res.status(404).send({ error: "Contract not found" });
    res.send(contract);
  } catch (error) {
    res.status(500).send({ error: "Error deleting contract" });
  }
});

export default router;
