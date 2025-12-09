function advancedPrioritizedQueue(customerIds, statuses) {
  const priorityOrder = ['vip', 'staff', 'regular']; // Define custom priority
  const priorityMap = {};
  const queues = {};

  // Setup: map each status to a number and init queues
  priorityOrder.forEach((status, index) => {
    priorityMap[status] = index;
    queues[status] = [];
  });

  // Distribute customers into the correct queue
  for (let i = 0; i < customerIds.length; i++) {
    const status = statuses[i].toLowerCase();
    if (queues.hasOwnProperty(status)) {
      queues[status].push(customerIds[i]);
    }
  }

  const result = [];

  // Processing Loop
  while (Object.values(queues).some(queue => queue.length > 0)) {
    for (let i = 0; i < priorityOrder.length; i++) {
      const currentStatus = priorityOrder[i];
      const nextStatus = priorityOrder[i + 1];

      // Process up to 3 from current (higher) priority
      let count = 0;
      while (queues[currentStatus].length > 0 && count < 3) {
        result.push(queues[currentStatus].shift());
        count++;
      }

      // Then process 1 from the next (lower) priority
      if (nextStatus && queues[nextStatus].length > 0) {
        result.push(queues[nextStatus].shift());
      }
    }
  }

  return result;
}


console.log(`Processing VIPs: ${queues['vip']}`);
console.log(`Processing Staff: ${queues['staff']}`);
console.log(`Processing Regulars: ${queues['regular']}`);
