import { memo } from "react";

interface TrashZoneProps {
  isActive: boolean;
  isHovered: boolean;
}

export const TrashZone = memo(function TrashZone({
  isActive,
  isHovered,
}: TrashZoneProps) {
  let className = "trash-zone";
  if (isActive) className += " trash-zone--active";
  if (isHovered) className += " trash-zone--hovered";

  return (
    <div className={className}>
      <span className="trash-zone__label">
        {isHovered ? "Release to delete" : "Drag here to delete"}
      </span>
    </div>
  );
});
