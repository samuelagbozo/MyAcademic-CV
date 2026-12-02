import PersonalDetailPreview from './preview/PersonalDetailPreview.jsx'
import SummaryPreview from './preview/SummaryPreview.jsx'
import ExperiencePreview from './preview/ExperiencePreview.jsx'
import LeadershipExperiencePreview from './preview/LeadershipExperiencePreview.jsx'
import EducationPreview from './preview/EducationPreview.jsx'
import ProjectPreview from './preview/ProjectPreview.jsx'
import SkillsPreview from './preview/SkillsPreview.jsx'
import CertificationsPreview from './preview/CertificationsPreview.jsx'
import AchievementsPreview from './preview/AchievementsPreview.jsx'
import CustomSectionsPreview from './preview/CustomSectionsPreview.jsx'
import ReferencesPreview from './preview/ReferencesPreview.jsx'

export function hasResumeContent(resume) {
  return Boolean(
    resume.firstName ||
    resume.middleName ||
    resume.lastName ||
    resume.fullName ||
    resume.jobTitle ||
    resume.profession ||
    resume.address ||
    resume.location ||
    resume.phone ||
    resume.email ||
    resume.linkedin ||
    resume.website ||
    resume.photo ||
    resume.summary ||
    resume.experience?.length ||
    resume.leadershipExperience?.length ||
    resume.education?.length ||
    resume.projects?.length ||
    resume.skills?.length ||
    resume.certifications?.length ||
    resume.achievements?.length ||
    resume.customSections?.length ||
    resume.references?.length,
  )
}

export function buildResumeSections(resume) {
  return [
    <PersonalDetailPreview key="personal" resume={resume} />,
    resume.summary && <SummaryPreview key="summary" summary={resume.summary} />,
    resume.education?.length > 0 && <EducationPreview key="education" education={resume.education} themeColor={resume.themeColor} />,
    resume.experience?.length > 0 && <ExperiencePreview key="experience" experience={resume.experience} themeColor={resume.themeColor} />,
    resume.projects?.length > 0 && <ProjectPreview key="projects" projects={resume.projects} themeColor={resume.themeColor} />,
    resume.skills?.length > 0 && <SkillsPreview key="skills" skills={resume.skills} themeColor={resume.themeColor} />,
    resume.certifications?.length > 0 && <CertificationsPreview key="certifications" certifications={resume.certifications} />,
    resume.leadershipExperience?.length > 0 && <LeadershipExperiencePreview key="leadership" experiences={resume.leadershipExperience} />,
    resume.achievements?.length > 0 && <AchievementsPreview key="achievements" achievements={resume.achievements} themeColor={resume.themeColor} />,
    resume.customSections?.length > 0 && <CustomSectionsPreview key="custom" sections={resume.customSections} />,
    resume.references?.length > 0 && <ReferencesPreview key="references" references={resume.references} themeColor={resume.themeColor} />,
  ].filter(Boolean)
}

export const wrapSections = (list, prefix = '') => list.map((section) => (
  <div className="resume-a4-section" key={`${prefix}${section.key}`}>{section}</div>
))

