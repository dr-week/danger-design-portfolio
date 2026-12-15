# Roadmap & DORA Metrics

## Delivery Model
- **Cadence:** Trunk-Based Development + Kanban continuous flow on `main`.
- **Quality Gates:** Automated Type Check (`tsc --noEmit`), Static Build (`npm run build`), `<= 150 LOC` modular cap, and Shift-Left `npm audit`.

## 4 DORA Metrics Targets
- **Deployment Frequency:** Daily / on-demand merges to `main`
- **Lead Time for Changes:** < 1 hour
- **Change Failure Rate:** < 5% (guarded by CI quality gates)
- **Time to Restore Service:** < 15 minutes (atomic `git revert`)

## Remaining 150-LOC Refactoring Milestones
- [ ] `src/components/LabScene.tsx` (343 LOC)
- [ ] `src/components/PhoneScene.tsx` (202 LOC)
- [ ] `src/components/ContactForm.tsx` (189 LOC)
- [ ] `src/components/RangeSection.tsx` (176 LOC)
- [ ] `src/components/sections/DevRange.tsx` (157 LOC)
