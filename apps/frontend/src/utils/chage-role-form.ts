import type { CreateCourseModelTarget } from '@buffetti/types';

export default function computeRoleTargets(
  selectedValues: string[],
  activeDepartments: { id: number; jobRoles: { id: number }[] }[],
  currentTargets: CreateCourseModelTarget[],
): CreateCourseModelTarget[] {
  const chosenRoles = selectedValues.map(
    (v) => JSON.parse(v) as { deptId: number; roleId: number },
  );

  const map = new Map<string, CreateCourseModelTarget>();

  for (const dept of activeDepartments) {
    const roles = chosenRoles.filter((r) => r.deptId === dept.id);

    if (roles.length > 0) {
      roles.forEach((r) => {
        map.set(`${dept.id}-${r.roleId}`, {
          department: dept.id,
          jobRole: r.roleId,
        });
      });
    } else {
      map.set(`${dept.id}`, { department: dept.id });
    }
  }

  const roleOnlyTargets = currentTargets.filter((t) => !('department' in t));

  return [...map.values(), ...roleOnlyTargets];
}
