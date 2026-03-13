const express = require("express");
const cors = require("cors");

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());

let workflowDb = {
  id: "wf-1",
  name: "Customer Welcome Flow",
  version: 1,
  nodes: [
    {
      id: "1",
      name: "Start Trigger",
      type: "trigger",
    },
    {
      id: "2",
      name: "Send Welcome Email",
      type: "action",
    },
  ],
};

app.get("/api/workflows/:id", (req, res) => {
  const { id } = req.params;

  if (workflowDb.id !== id) {
    return res.status(404).json({
      message: "Workflow not found",
    });
  }

  return res.json(workflowDb);
});

app.put("/api/workflows/:id", (req, res) => {
  const { id } = req.params;
  const { name, nodes } = req.body;

  if (workflowDb.id !== id) {
    return res.status(404).json({
      message: "Workflow not found",
    });
  }

  workflowDb = {
    ...workflowDb,
    id,
    name,
    nodes,
    version: workflowDb.version + 1,
  };

  return res.json(workflowDb);
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
