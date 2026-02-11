from langgraph.graph import StateGraph, END
from .nodes import AgentState, classify_input, call_model

# Initialize the graph
workflow = StateGraph(AgentState)

# Add nodes
workflow.add_node("classifier", classify_input)
workflow.add_node("model_node", call_model)

# Define edges
workflow.set_entry_point("classifier")
workflow.add_edge("classifier", "model_node")
workflow.add_edge("model_node", END)

# Compile the graph
agent_graph = workflow.compile()
