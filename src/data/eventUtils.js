export const filterOptions = {
  locations: ["All locations", "College Lane"],
  dates: ["All dates", "15 April", "18 April", "19 April", "29 March", "3 May", "8 May"],
  categories: ["All categories", "Social", "Gaming", "Sports", "Music"],
  types: [
    { key: "free", label: "Free to join" },
    { key: "member", label: "Society Member" },
    { key: "ticket", label: "Ticket required" },
  ],
};

export function createDefaultFilters() {
  return {
    location: "All locations",
    date: "All dates",
    category: "All categories",
    types: {
      free: true,
      member: true,
      ticket: true,
    },
  };
}

export function buildInitialTicketSelections(events) {
  return events.reduce((acc, event) => {
    if (event.ticketRows?.length) {
      acc[event.id] = event.ticketRows.reduce((ticketAcc, row) => {
        ticketAcc[row.label] = row.count;
        return ticketAcc;
      }, {});
    }

    return acc;
  }, {});
}

export function applyEventFilters(events, filters) {
  return events.filter((event) => {
    const matchesLocation =
      filters.location === "All locations" || event.locationLabel === filters.location;
    const matchesDate = filters.date === "All dates" || event.shortDate === filters.date;
    const matchesCategory =
      filters.category === "All categories" || event.category === filters.category;
    const matchesType = Boolean(filters.types[event.type]);

    return matchesLocation && matchesDate && matchesCategory && matchesType;
  });
}

export function groupEventsByHeading(events) {
  const grouped = events.reduce((acc, event) => {
    if (!acc[event.group]) {
      acc[event.group] = [];
    }

    acc[event.group].push(event);
    return acc;
  }, {});

  return Object.entries(grouped).map(([heading, items]) => ({ heading, items }));
}

export function formatAttendeeCount(count) {
  return `${count} going`;
}

export function calculateTicketTotal(ticketRows, selectionMap = {}) {
  return ticketRows.reduce((total, row) => {
    const numericPrice = Number(row.price.replace("£", ""));
    const quantity = selectionMap[row.label] ?? row.count ?? 0;
    return total + numericPrice * quantity;
  }, 0);
}

export function getEventsByIds(events, ids = []) {
  return ids
    .map((id) => events.find((event) => event.id === id))
    .filter(Boolean);
}
