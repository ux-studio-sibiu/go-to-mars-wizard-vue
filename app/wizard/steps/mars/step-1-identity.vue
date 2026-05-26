<script setup lang="ts">
import { Field, FieldError, FieldHint, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import {
  DEPARTURE_WAVES,
  EARTH_JURISDICTIONS,
  ESTATE_DISPOSITIONS,
  PRONOUN_OPTIONS,
  identitySchema,
} from '~~/shared/wizard/steps/mars'
import type { WizardFieldErrors } from '~~/shared/wizard/types'
import { useStepForm } from '../../composables/useStepForm'
import { Button } from '@/components/ui/button'

interface Props {
  initialValues: Record<string, unknown>
  serverErrors?: WizardFieldErrors
  isSubmitting: boolean
}
const props = defineProps<Props>()
const emit = defineEmits<{ submit: [values: Record<string, unknown>]; back: [] }>()

const form = useStepForm(
  identitySchema,
  () => props.initialValues,
  () => props.serverErrors,
)

const [fullName, fullNameAttrs] = form.defineField('fullName')
const [martianAlias, aliasAttrs] = form.defineField('martianAlias')
const [dateOfBirth, dobAttrs] = form.defineField('dateOfBirth')
const [earthJurisdiction, jurisdictionAttrs] = form.defineField('earthJurisdiction')
const [pronounsPostCryosleep, pronounsAttrs] = form.defineField('pronounsPostCryosleep')
const [emergencyContact, emergencyAttrs] = form.defineField('emergencyContact')
const [departureWave, departureAttrs] = form.defineField('departureWave')
const [estateDisposition, estateAttrs] = form.defineField('estateDisposition')
const [waivesEarthClaims, waiverAttrs] = form.defineField('waivesEarthClaims')
const [consentsToTissueHarvest, harvestAttrs] = form.defineField('consentsToTissueHarvest')

const onSubmit = form.handleSubmit((values) => emit('submit', values))
</script>

<template>
  <div class="min-h-0 flex-1 overflow-y-auto p-6">
    <p class="mb-1 text-sm text-muted-foreground">
      Form MRSA-26, §1 — Identification, jurisdictional standing, and pre-emptive waivers.
    </p>
    <p class="mb-6 text-xs text-muted-foreground">
      All fields are submitted under penalty of perjury per Interplanetary Code §214(b). Falsification may result in revocation of boarding privileges and/or atmospheric jettison.
    </p>

    <form id="wizard-step-form" novalidate @submit="onSubmit">
      <div class="wizard-dialog-grid">
        <Field name="fullName" :error="form.errors.value.fullName">
          <FieldLabel>Legal Earth name</FieldLabel>
          <Input v-model="fullName" v-bind="fullNameAttrs" type="text" placeholder="As registered with the UN Births Registry" />
          <FieldError />
        </Field>

        <Field name="martianAlias" :error="form.errors.value.martianAlias">
          <FieldLabel>Preferred Martian designation</FieldLabel>
          <Input v-model="martianAlias" v-bind="aliasAttrs" type="text" placeholder="e.g. Voss-7" />
          <FieldHint>Must begin with a capital letter (reg. 7.3.2). Subject to Council vetting.</FieldHint>
          <FieldError />
        </Field>

        <Field name="dateOfBirth" :error="form.errors.value.dateOfBirth">
          <FieldLabel>Date of birth (Earth Gregorian)</FieldLabel>
          <Input v-model="dateOfBirth" v-bind="dobAttrs" type="date" />
          <FieldHint>Used for actuarial dust-storm projections per Schedule 4.2.</FieldHint>
          <FieldError />
        </Field>

        <Field name="earthJurisdiction" :error="form.errors.value.earthJurisdiction">
          <FieldLabel>Earth jurisdiction of origin</FieldLabel>
          <Select v-model="earthJurisdiction" v-bind="jurisdictionAttrs">
            <option value="" disabled>Select jurisdiction…</option>
            <option v-for="o in EARTH_JURISDICTIONS" :key="o.value" :value="o.value">{{ o.label }}</option>
          </Select>
          <FieldError />
        </Field>

        <Field name="pronounsPostCryosleep" :error="form.errors.value.pronounsPostCryosleep">
          <FieldLabel>Pronouns (post-cryosleep)</FieldLabel>
          <Select v-model="pronounsPostCryosleep" v-bind="pronounsAttrs">
            <option value="" disabled>Select…</option>
            <option v-for="o in PRONOUN_OPTIONS" :key="o.value" :value="o.value">{{ o.label }}</option>
          </Select>
          <FieldHint>May differ from your pre-cryosleep pronouns. The Council disclaims liability for identity drift.</FieldHint>
          <FieldError />
        </Field>

        <Field name="emergencyContact" :error="form.errors.value.emergencyContact">
          <FieldLabel>Emergency Earth contact</FieldLabel>
          <Input v-model="emergencyContact" v-bind="emergencyAttrs" type="text" placeholder="Full name + relationship" />
          <FieldHint>Person to be notified of mission outcomes adverse to the applicant.</FieldHint>
          <FieldError />
        </Field>

        <Field name="departureWave" :error="form.errors.value.departureWave">
          <FieldLabel>Departure manifest preference</FieldLabel>
          <Select v-model="departureWave" v-bind="departureAttrs">
            <option value="" disabled>Select wave…</option>
            <option v-for="o in DEPARTURE_WAVES" :key="o.value" :value="o.value">{{ o.label }}</option>
          </Select>
          <FieldHint>Subject to availability. Cargo-class applicants are non-refundable.</FieldHint>
          <FieldError />
        </Field>

        <Field name="estateDisposition" :error="form.errors.value.estateDisposition">
          <FieldLabel>Estate disposition</FieldLabel>
          <Select v-model="estateDisposition" v-bind="estateAttrs">
            <option value="" disabled>Select disposition…</option>
            <option v-for="o in ESTATE_DISPOSITIONS" :key="o.value" :value="o.value">{{ o.label }}</option>
          </Select>
          <FieldHint>Earth-side assets cannot remain in legal limbo after departure.</FieldHint>
          <FieldError />
        </Field>

        <Field name="waivesEarthClaims" :error="form.errors.value.waivesEarthClaims" class="wizard-dialog-grid-span-full">
          <FieldLabel class="flex items-start gap-2 font-normal">
            <Checkbox v-model="waivesEarthClaims" v-bind="waiverAttrs" class="mt-1" />
            <span>
              I waive all claims to Earth-side property, citizenship, social-security entitlements,
              and unread emails upon departure. I acknowledge that the Mars Council does not
              recognize Earth-issued power of attorney.
            </span>
          </FieldLabel>
          <FieldError />
        </Field>

        <Field name="consentsToTissueHarvest" :error="form.errors.value.consentsToTissueHarvest" class="wizard-dialog-grid-span-full">
          <FieldLabel class="flex items-start gap-2 font-normal">
            <Checkbox v-model="consentsToTissueHarvest" v-bind="harvestAttrs" class="mt-1" />
            <span>
              I authorize post-mortem biological recovery and consent to the processing of my
              remains into colony fertilizer, structural calcium composite, or other useful
              feedstock at the Council's sole discretion (Schedule 9, Annex C).
            </span>
          </FieldLabel>
          <FieldError />
        </Field>
      </div>
    </form>
  </div>
  <div class="wizard-dialog-step-footer shrink-0 border-t flex justify-end gap-2 px-6 py-4">
    <Button variant="btn-primary" form="wizard-step-form" type="submit">Next</Button>
  </div>
</template>
