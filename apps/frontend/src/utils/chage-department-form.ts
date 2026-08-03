import type { CreateCourseModelTarget, RiskKind } from '@buffetti/types';

export default function computeDepartmentTargets(
  selectedIds: string[],
  departments: { id: number; risk?: RiskKind }[],
  currentTargets: CreateCourseModelTarget[],
) {
  const targetIds = selectedIds.map(Number);

  const newTargets: CreateCourseModelTarget[] = [];

  for (const id of targetIds) {
    const existing = currentTargets.filter(
      (t): t is { department: number; jobRole?: number } =>
        'department' in t && t.department === id,
    );

    if (existing.length > 0) {
      newTargets.push(...existing);
    } else {
      newTargets.push({ department: id });
    }
  }

  const roleOnlyTargets = currentTargets.filter(
    (t): t is { jobRole: number } => !('department' in t),
  );

  newTargets.push(...roleOnlyTargets);

  let newRisk = null;
  if (targetIds.length > 0) {
    const first = departments.find((d) => d.id === targetIds[0]);
    if (first) newRisk = first.risk;
  }

  return { newTargets, newRisk };
}
