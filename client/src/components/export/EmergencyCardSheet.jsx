// client/src/components/export/EmergencyCardSheet.jsx

// Renders the A4 printable Emergency Medical ID Card (Front & Back) in CR80 wallet size.
// Front displays NID/passport-style photo, identity, blood group, and all 3 emergency contacts.
// Back displays illnesses list, allergies, and patient location/address.

import { calculateAge } from "../../utils/export/healthReportFormatters";

const CARD_STYLE = {
  width: "85.6mm",
  height: "53.98mm",
};

// Returns up to 2 uppercase initials when no profile photo is set.
function getInitials(name) {
  if (!name) return "MS";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return parts
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export default function EmergencyCardSheet({ profile, userInfo }) {
  const fullName = userInfo?.name || "Cardholder";
  const photoUrl =
    userInfo?.profilePhotoUrl?.trim() || profile?.profilePhotoUrl?.trim() || "";
  const age = calculateAge(profile?.dob);
  const sex = profile?.gender || "";
  const bloodGroup = profile?.bloodGroup || "N/A";

  const emergencyContacts = Array.isArray(profile?.emergencyContacts)
    ? profile.emergencyContacts.filter((c) => c?.name || c?.phone).slice(0, 3)
    : [];

  const allergies = profile?.allergies?.trim() || "";
  const illnesses = Array.isArray(profile?.chronicIllnesses)
    ? profile.chronicIllnesses
    : [];

  const addressParts = [
    profile?.location?.streetAddress,
    profile?.location?.upazila,
    profile?.location?.district,
  ].filter(Boolean);
  const fullLocation = addressParts.join(", ");

  const metaParts = [age != null ? `Age ${age}` : "", sex].filter(Boolean);

  return (
    <article
      className="a4-sheet relative flex flex-col justify-between"
      style={{ padding: "14mm 16mm 12mm 16mm" }}
      aria-label="MediSync Printable Emergency Medical Card (A4)"
    >
      {/* Top accent bar on the A4 sheet */}
      <div
        className="absolute inset-x-0 top-0 h-[4.5px]"
        style={{
          background: "linear-gradient(90deg, #F43F5E 0%, #2563EB 100%)",
        }}
      />

      <div className="flex flex-col items-center">
        {/* Sheet Header & Print Instructions */}
        <header className="w-full border-b border-slate-200 pb-4 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F43F5E]">
            MediSync Emergency Medical ID
          </p>
          <h1 className="mt-1 text-[16px] font-extrabold tracking-tight text-slate-900">
            Wallet-Sized Emergency Card (Front &amp; Back)
          </h1>
          <p className="mt-1.5 text-[10px] text-slate-600">
            Print on A4 paper at <strong>100% / Actual Size</strong> (do not
            enable Fit to Page). Cut along the dashed borders (85.6 &times;
            53.98 mm), place back-to-back, and laminate or insert into a wallet
            sleeve.
          </p>
        </header>

        {/* FRONT CARD */}
        <section className="mt-[15mm] flex flex-col items-center">
          <span className="mb-2 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500">
            Front Side &mdash; Identity &amp; Emergency Contacts
          </span>

          <div className="border border-dashed border-slate-400 p-[1.5mm]">
            <div
              style={CARD_STYLE}
              className="flex flex-col justify-between overflow-hidden rounded-[2.5mm] border border-slate-300 bg-white text-slate-900"
            >
              {/* Urgent Coral Header */}
              <div
                className="flex items-center justify-between px-3 py-1 text-white"
                style={{
                  background: "linear-gradient(90deg, #E11D48 0%, #F43F5E 100%)",
                }}
              >
                <span className="text-[9.5px] font-extrabold uppercase tracking-[0.12em]">
                  Emergency Medical ID
                </span>
                <span className="text-[8.5px] font-semibold opacity-95">
                  MediSync
                </span>
              </div>

              {/* NID / Passport-style Identity Row */}
              <div className="flex items-center gap-2.5 px-3 py-1.5">
                {/* Square 1:1 Photo Frame */}
                <div className="h-[19mm] w-[19mm] shrink-0 overflow-hidden rounded-[1.4mm] border border-slate-300 bg-slate-100">
                  {photoUrl ? (
                    <img
                      src={photoUrl}
                      alt={fullName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-slate-200 text-[13px] font-extrabold text-slate-600">
                      {getInitials(fullName)}
                    </div>
                  )}
                </div>

                {/* Cardholder Name & Meta */}
                <div className="min-w-0 flex-1">
                  <span className="block text-[7.5px] font-bold uppercase tracking-wider text-slate-400">
                    Cardholder
                  </span>
                  <p className="truncate text-[14px] font-extrabold leading-tight text-slate-900">
                    {fullName}
                  </p>
                  <p className="mt-0.5 truncate text-[10px] font-semibold text-slate-600">
                    {metaParts.length > 0
                      ? metaParts.join(" · ")
                      : "Emergency Medical Profile"}
                  </p>
                </div>

                {/* Blood Group Badge */}
                <div className="flex shrink-0 flex-col items-center justify-center rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1 text-center">
                  <span className="text-[7px] font-bold uppercase tracking-wider text-rose-600">
                    Blood
                  </span>
                  <span className="text-[18px] font-black leading-none text-[#E11D48]">
                    {bloodGroup}
                  </span>
                </div>
              </div>

              {/* All 3 Emergency Contacts on Front */}
              <div className="flex flex-1 flex-col justify-center border-t border-rose-100 bg-rose-50/40 px-3 py-1">
                <span className="mb-0.5 block text-[7.5px] font-extrabold uppercase tracking-wider text-[#E11D48]">
                  Emergency Contacts
                </span>
                {emergencyContacts.length > 0 ? (
                  <div className="space-y-0.5">
                    {emergencyContacts.map((contact, idx) => (
                      <div
                        key={`${contact.name}-${idx}`}
                        className="flex items-baseline justify-between gap-2 text-[9.5px] leading-tight"
                      >
                        <p className="truncate font-bold text-slate-900">
                          {contact.name}
                          {contact.relation ? (
                            <span className="ml-1 font-normal text-slate-600">
                              ({contact.relation})
                            </span>
                          ) : null}
                        </p>
                        <p className="shrink-0 font-mono text-[10px] font-extrabold text-slate-900">
                          {contact.phone || "—"}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[8.5px] text-slate-500">
                    Add emergency contacts in your MediSync Profile.
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Cut divider hint */}
        <div className="my-[12mm] flex w-full max-w-[110mm] items-center gap-3 text-[8.5px] font-medium text-slate-400">
          <span className="h-px flex-1 border-t border-dashed border-slate-300" />
          <span>Cut each card along the dashed outline</span>
          <span className="h-px flex-1 border-t border-dashed border-slate-300" />
        </div>

        {/* BACK CARD */}
        <section className="flex flex-col items-center">
          <span className="mb-2 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-500">
            Back Side &mdash; Medical Information &amp; Location
          </span>

          <div className="border border-dashed border-slate-400 p-[1.5mm]">
            <div
              style={CARD_STYLE}
              className="flex flex-col justify-between overflow-hidden rounded-[2.5mm] border border-slate-300 bg-white text-slate-900"
            >
              {/* Royal Blue Clinical Header */}
              <div
                className="flex items-center justify-between px-3 py-1 text-white"
                style={{
                  background: "linear-gradient(90deg, #2563EB 0%, #0EA5E9 100%)",
                }}
              >
                <span className="text-[9px] font-extrabold uppercase tracking-[0.12em]">
                  Medical Info &amp; Location
                </span>
                <span className="text-[8.5px] font-bold opacity-95">
                  Blood: {bloodGroup}
                </span>
              </div>

              {/* Illnesses List, Allergies, and Location */}
              <div className="flex flex-1 flex-col justify-evenly px-3 py-1 text-[9px] leading-snug">
                <div>
                  <span className="block text-[7.5px] font-extrabold uppercase tracking-wider text-[#2563EB]">
                    Illnesses
                  </span>
                  {illnesses.length > 0 ? (
                    <ul className="mt-0.5 grid grid-cols-2 gap-x-2.5 gap-y-0.5 text-[9px] text-slate-800">
                      {illnesses.slice(0, 6).map((illness) => (
                        <li key={illness} className="truncate">
                          <span className="mr-1 font-bold text-[#2563EB]">
                            •
                          </span>
                          {illness}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-slate-500">None reported</p>
                  )}
                </div>

                <div className="border-t border-slate-100 pt-1">
                  <span className="text-[7.5px] font-extrabold uppercase tracking-wider text-[#E11D48]">
                    Allergies:{" "}
                  </span>
                  <span className="line-clamp-2 text-[9px] text-slate-800">
                    {allergies || "None reported"}
                  </span>
                </div>

                <div className="border-t border-slate-100 pt-1">
                  <span className="text-[7.5px] font-extrabold uppercase tracking-wider text-slate-600">
                    Location:{" "}
                  </span>
                  <span className="line-clamp-2 text-[9px] text-slate-800">
                    {fullLocation || "Not specified"}
                  </span>
                </div>
              </div>

              {/* Back Card Footer */}
              <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-3 py-1 text-[7.5px] text-slate-500">
                <span>Show to paramedics or ER staff</span>
                <span className="font-semibold text-slate-700">MediSync</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* A4 Page Footer */}
      <footer className="flex items-center justify-between border-t border-slate-200 pt-2.5 text-[8.5px] text-slate-500">
        <span>
          Standard CR80 Wallet ID Size (85.6 &times; 53.98 mm) · Print at 100%
          Scale
        </span>
        <span className="font-semibold text-slate-700">Page 1 of 1</span>
      </footer>
    </article>
  );
}
