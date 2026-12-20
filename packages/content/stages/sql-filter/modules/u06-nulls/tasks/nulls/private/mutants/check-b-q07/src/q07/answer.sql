SELECT place, asset FROM inspections WHERE COALESCE(faults, 0) = 0;
