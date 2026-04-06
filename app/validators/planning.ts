import vine from '@vinejs/vine'

export const storePlanningValidator = vine.compile(
  vine.object({
    attribute: vine.string().trim().minLength(2),
    employeId: vine.number().positive(),
  })
)

export const updatePlanningValidator = vine.compile(
  vine.object({
    attribute: vine.string().trim().minLength(2).optional(),
    employeId: vine.number().positive().optional(),
  })
)
