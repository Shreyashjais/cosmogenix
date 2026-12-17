import { FiMapPin, FiPhone, FiMail, FiClock } from "react-icons/fi";

function ClinicInfoCard() {
  return (
    <div
      className="
        h-full
        bg-[#fbf6f1]
        border border-[#e8ddd8]
        rounded-[32px]
        p-8 lg:p-10
      "
    >
      <p
        className="
          font-header
          uppercase
          tracking-[0.3em]
          text-brand font-semibold
        "
      >
        Visit Us
      </p>
      <h2 className="font-serif text-4xl text-[#2d2d2d] mt-4">Cosmogenix</h2>
      <div className="mt-8 space-y-8">
        <div className="flex gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f2dadf]">
            <FiMapPin size={18} className="text-brand" />
          </div>
          <div>
            <p className="text-brand text-xs uppercase tracking-[0.15em] font-semibold">
              Address
            </p>
            <p className="mt-2 text-[#6e7688] leading-7 text-sm">
              Gate No. 4, ARS Complex,
              <br />
              Near Beta I,
              <br />
              Greater Noida,
              <br />
              Uttar Pradesh 201308
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f2dadf]">
            <FiClock size={18} className="text-brand" />
          </div>
          <div>
            <p className="text-brand text-xs font-semibold uppercase tracking-[0.15em]">
              Working Hours
            </p>
            <p className="mt-2 text-[#6e7688] leading-7 text-sm">
              Monday – Saturday
              <br />
              10:00 AM – 8:00 PM
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f2dadf]">
            <FiPhone size={18} className="text-brand" />
          </div>
          <div>
            <p className="text-brand font-semibold text-xs uppercase tracking-[0.15em]">
              Contact
            </p>
            <p className="mt-2 text-[#6e7688] text-sm">+91 XXXXX XXXXX</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f2dadf]">
            <FiMail size={18} className="text-brand" />
          </div>
          <div>
            <p className="text-brand font-semibold text-xs uppercase tracking-[0.15em]">
              Email
            </p>
            <p className="mt-2 text-[#6e7688] break-all text-sm">
              support@cosmogenix.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ClinicInfoCard;
