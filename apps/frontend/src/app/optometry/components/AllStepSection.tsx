// components/AllStepsSection.tsx
import { FeatureStepRow } from "./FeatureStepRow";

export default function AllStepsSection() {
  return (
    <>
      <FeatureStepRow
        step={1}
        tag="Adit Voice & Patient Recall"
        title="Intelligent Phone System Drives Better Conversations with Patients"
        cards={[
          {
            image: "http://localhost:1337/uploads/adit_voice_and_patient_card_a680e22694.gif",
            alt: "Caller ID dashboard",
            caption:
              "On inbound ring, Adit immediately shows which patient is calling.",
          },
          {
            image: "http://localhost:1337/uploads/immediately_see_all_of_the_critical_action_items_to_discuss_with_that_patient_d8671093c5.png",
            alt: "Call controls",
            caption:
              "Internal or 3‑way calls created in seconds to discuss while patient waits.",
          },
          {
            image: "http://localhost:1337/uploads/see_all_patients_and_add_any_notes_necessary_so_that_everyone_is_on_the_same_page_8b51332348.png",
            alt: "Notes on screen",
            caption:
              "See all previous and Adit Anywhere notes so the team is on the same page.",
          }
         
        ]}
      />

      <FeatureStepRow
        step={2}
        tag="Digital Forms"
        title="Integrated Digital Forms Save Your Staff Time"
        cards={[
          {
            image: "http://localhost:1337/uploads/allow_patients_to_check_in_complete_forms_on_adits_ipad_kiosk_8e6fcc20bd.png",
            alt: "Tablet forms",
            caption:
              "Allow patients to check in and complete forms on Adit’s iPad kiosk.",
          },
          {
            image: "http://localhost:1337/uploads/digital_form_gif_60866542c9.gif",
            alt: "Mobile form",
            caption:
              "Connect patient forms with your practice management system in a click.",
          },
          {
            image: "http://localhost:1337/uploads/worry_less_about_keeping_track_of_allergies_medications_and_medical_history_0fe830c0ec.png",
            alt: "Medical history",
            caption:
              "Streamline medical history, consent, and clinical intake.",
          },
          {
            image: "http://localhost:1337/uploads/auto_assign_forms_to_patients_based_on_the_type_of_appointment_tx_code_1d47b5332b.png",
            alt: "Auto‑assign forms",
            caption:
              "Auto‑assign forms based on visit type so every appointment is pre‑checked.",
          },
        ]}
      />

      <FeatureStepRow
        step={3}
        tag="ASAP Lists"
        title="Eliminate Gaps in Your Schedule with Adit’s Waitlist Feature"
        cards={[
          {
            image: "http://localhost:1337/uploads/asap_list1_gif_47d8d395ce.gif",
            alt: "ASAP patient tile",
            caption:
              "Add patients who want earlier appointments into your ASAP list.",
          },
          {
            image: "http://localhost:1337/uploads/asap_list2_gif_7e4a651f15.gif",
            alt: "ASAP list",
            caption:
              "In the event of cancellation, select this ASAP list and text them.",
          },
          {
            image: "http://localhost:1337/uploads/asap_list3_gif_20513f9d8d.gif",
            alt: "Waitlist response",
            caption: "Eliminate gaps in your schedule with one‑tap booking.",
          }
          
        ]}
      />

      <FeatureStepRow
        step={4}
        tag="Adit Patient Lists & Mass Texting"
        title="Recall on Steroids! Adit’s Patient Lists with Mass Texting is a Game Changer"
        cards={[
          {
            image: "http://localhost:1337/uploads/automated_recall_report_shows_you_which_patients_became_due_today_a1987cd37b.png",
            alt: "Recall report",
            caption:
              "Automated recall report shows which patients became due today.",
          },
          {
            image: "http://localhost:1337/uploads/patient_lists_and_mass_texting_gif_a5067cc57a.gif",
            alt: "Patient filter",
            caption:
              "Patient Lists empower you to create segmented lists of patients.",
          },
          {
            image: "http://localhost:1337/uploads/mass_texting_allows_you_to_reach_out_to_these_lists_in_a_matter_of_seconds_fd65ef147b.png",
            alt: "Mass texting",
            caption:
              "Mass texting allows you to reach out to these lists in seconds.",
          }
         
        ]}
      />

      <FeatureStepRow
        step={5}
        tag="Adit Pay"
        title="Improve Collections with the Most Advanced Payment Solution: Adit Pay"
        showArrows
        cards={[
          {
            image: "http://localhost:1337/uploads/adit_pay1_gif_4af541b7be.gif",
            alt: "Text to pay",
            caption:
              "Give your patients more payment options including text to pay.",
          },
          {
            image: "http://localhost:1337/uploads/eliminate_collection_calls_and_automate_payment_text_reminders_2869ccadfa.png",
            alt: "Payment reminder",
            caption:
              "Eliminate collection calls and automate payment text reminders.",
          },
          {
            image: "http://localhost:1337/uploads/adit_pay3_gif_c1dbb93877.gif",
            alt: "Post to ledger",
            caption:
              "Upon receiving payment, Adit posts the record into the patient’s ledger.",
          },
          {
            image: "http://localhost:1337/uploads/adit_pay4_gif_21d7cf6f7b.gif",
            alt: "Payment plan",
            caption:
              "Allow patients to pay balances over time with payment plans.",
          },
        ]}
      />
    </>
  );
}
