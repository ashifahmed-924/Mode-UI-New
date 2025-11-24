import Badge from "../elements/ui/Badge";

export default function AnnouncementBar() {
  return (
    <div className="w-full bg-white border-b border-bordergray">
      <div className="w-full flex flex-row justify-center items-center p-2 gap-2">
        <Badge>Announcement</Badge>
        <p className="text-text-primary font-inter font-medium text-body-xs sm:text-body-sm text-left">
          We are happy to announce that we raised $2 Million in Seed Funding
        </p>
      </div>
    </div>
  );
}
