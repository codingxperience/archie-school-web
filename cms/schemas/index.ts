import { admissionsStepSchema } from "./admissionsStep";
import { campusSchema } from "./campus";
import { contactSubmissionSchema } from "./contactSubmission";
import { eventSchema } from "./event";
import { galleryAlbumSchema } from "./galleryAlbum";
import { inquirySubmissionSchema } from "./inquirySubmission";
import { newsPostSchema } from "./newsPost";
import { programStageSchema } from "./programStage";
import { prospectusSchema } from "./prospectus";
import { siteSettingsSchema } from "./siteSettings";
import { teacherSchema } from "./teacher";

export const schemaTypes = [
  siteSettingsSchema,
  campusSchema,
  programStageSchema,
  teacherSchema,
  eventSchema,
  newsPostSchema,
  galleryAlbumSchema,
  admissionsStepSchema,
  prospectusSchema,
  inquirySubmissionSchema,
  contactSubmissionSchema
];
