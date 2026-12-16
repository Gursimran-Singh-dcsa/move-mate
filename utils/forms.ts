import { triggerEvent } from "@/utils/gtm";

/** Form names sent to GTM/GA4. They match each <form id>, so GA4's form_start shows the same name. */
export type FormName = "quote_form" | "homepage_quote_form" | "callback_form";

/**
 * NZ phone numbers: mobiles (021, 022, 027, 029...), landlines (03, 04, 06,
 * 07, 09) and freephone (0800, 0508). Accepts +64 / 0064 and spaces, dashes
 * or brackets.
 */
export const isValidNzPhone = (phone: string) => {
  let n = phone.replace(/[\s().-]/g, "");
  if (n.startsWith("+64")) n = `0${n.slice(3)}`;
  else if (n.startsWith("0064")) n = `0${n.slice(4)}`;
  // People often write +64 021..., which leaves a double zero.
  n = n.replace(/^00/, "0");
  return /^(?:02\d{7,9}|0[34679]\d{7}|0(?:800|508)\d{6,7})$/.test(n);
};

/** Tells GTM which check stopped a form, so drop-off reasons show in GA4. */
export const formErrorEvent = (formName: FormName, errorField: string) => {
  triggerEvent("form_error", { form_name: formName, error_field: errorField });
};
