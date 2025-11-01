export const users = {
  u1: { id: "u1", name: "Petr" },
  u2: { id: "u2", name: "Michaela"},
  u3: { id: "u3", name: "Robin" }
};

export const initial_list = [
  {
    id: "cooking",
    name: "Cooking",
    ownerId: "u1",
    members: ["u1", "u2", "u3"],
    archived: false,
    items: [
      { id: "i1", name: "bread", checked: true },
      { id: "i2", name: "eggs", checked: false },
      { id: "i3", name: "chicken", checked: false }
    ],
    updatedAt: new Date("2025-10-01T12:00:00Z").toISOString()
  },
  {
    id: "grilling",
    name: "Grilling",
    ownerId: "u2",
    members: ["u2"],
    archived: false,
    items: [{ id: "i10", name: "meat", checked: false }],
    updatedAt: new Date("2025-10-02T08:00:00Z").toISOString()
  }
];
