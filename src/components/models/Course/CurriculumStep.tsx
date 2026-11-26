import { Plus, Trash2, GripVertical, ChevronDown, ChevronUp, Loader2 } from "lucide-react";
import { useFormContext, useFieldArray } from "react-hook-form";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import type { CourseFormData } from "../../../lib/schema/CourseSchema";
import { useState } from "react";
import { useDeleteSection, useDeleteLesson } from "../../../features/admin/hooks/useSections";
import DeleteModal from "../DeleteModal";

function LessonItem({ sectionIndex, lessonIndex, removeLesson }: { sectionIndex: number; lessonIndex: number; removeLesson: (index: number) => void }) {
  const { t } = useTranslation();
  const { id: courseId } = useParams();
  const { register, watch, formState: { errors } } = useFormContext<CourseFormData>();
  const { mutateAsync: deleteLessonAsync, isPending: isDeletingLesson } = useDeleteLesson();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const lessonType = watch(`sections.${sectionIndex}.lessons.${lessonIndex}.type`) || "video";
  const lessonId = watch(`sections.${sectionIndex}.lessons.${lessonIndex}.id`);
  const lessonTitle = watch(`sections.${sectionIndex}.lessons.${lessonIndex}.title`) || t('courses.thisLesson', 'this lesson');
  const lessonError = errors.sections?.[sectionIndex]?.lessons?.[lessonIndex];

  const handleDeleteClick = () => {
    if (lessonId) {
      setIsDeleteModalOpen(true);
    } else {
      removeLesson(lessonIndex);
    }
  };

  const handleConfirmDelete = async () => {
    if (lessonId) {
      try {
        await deleteLessonAsync({ lessonId, courseId });
        removeLesson(lessonIndex);
      } catch (err) {
        console.error("Failed to delete lesson:", err);
      }
    }
  };

  return (
    <div className="bg-[#f8fafc] border border-gray-100 rounded-lg p-3 group">
      <div className="flex items-center gap-3">
        <GripVertical className="text-gray-300 cursor-grab group-hover:text-gray-400 transition-colors shrink-0" size={16} />
        
        <div className="relative">
          <select {...register(`sections.${sectionIndex}.lessons.${lessonIndex}.type`)} className="appearance-none bg-white border border-gray-200 rounded-md py-1.5 ps-3 pe-8 text-sm focus:outline-none focus:ring-1 focus:ring-[#163f5f] text-gray-700 font-medium cursor-pointer">
            <option value="video">{t('courseDetails.lecture', 'Video')}</option>
            <option value="article">{t('courses.article', 'Article')}</option>
            <option value="quiz">{t('courseDetails.quiz', 'Quiz')}</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center px-2 text-gray-400">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <input 
            {...register(`sections.${sectionIndex}.lessons.${lessonIndex}.title`)}
            placeholder={t('courses.lessonTitle', 'Lesson Title')}
            className={`bg-white border rounded-md px-3 py-1.5 text-sm w-full focus:outline-none focus:ring-1 focus:ring-[#163f5f] ${lessonError?.title ? 'border-red-500' : 'border-gray-200'}`}
          />
          {lessonError?.title && <span className="text-xs text-red-500 mt-1">{lessonError.title.message}</span>}
        </div>

        <div className="w-24 flex flex-col">
          <div className="relative">
            <input 
              type="number" 
              {...register(`sections.${sectionIndex}.lessons.${lessonIndex}.duration`, { valueAsNumber: true })}
              placeholder={t('courses.durationPlaceholder', 'Min')}
              className="bg-white border border-gray-200 rounded-md ps-3 pe-6 py-1.5 text-sm w-full focus:outline-none focus:ring-1 focus:ring-[#163f5f]"
            />
            <span className="absolute end-2 top-1.5 text-xs text-gray-400 pointer-events-none">{t('courses.minutesShort', 'm')}</span>
          </div>
        </div>

        <button 
          type="button" 
          onClick={handleDeleteClick} 
          disabled={isDeletingLesson}
          className="text-gray-400 hover:text-red-500 transition-colors p-1 cursor-pointer disabled:opacity-50" 
          title={t('common.delete', 'Delete')}
        >
          {isDeletingLesson ? <Loader2 size={16} className="animate-spin text-red-500" /> : <Trash2 size={16} />}
        </button>
      </div>

      <div className="mt-3 ms-7">
        {lessonType === "video" ? (
          <input 
            {...register(`sections.${sectionIndex}.lessons.${lessonIndex}.videoUrl`)}
            placeholder={t('courses.videoUrlPlaceholder', 'Video URL (e.g. YouTube or Vimeo link)')}
            className="bg-white border border-gray-200 rounded-md px-3 py-1.5 text-sm w-full focus:outline-none focus:ring-1 focus:ring-[#163f5f]"
          />
        ) : (
          <input 
            type="file"
            {...register(`sections.${sectionIndex}.lessons.${lessonIndex}.file`)}
            className="block w-full text-sm text-gray-500 file:me-4 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-[#163f5f] file:text-white hover:file:bg-[#1a4d74] transition-colors cursor-pointer"
          />
        )}
      </div>

      <DeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        name={lessonTitle}
        onDelete={handleConfirmDelete}
      />
    </div>
  );
}

function SectionItem({ sectionIndex, removeSection }: { sectionIndex: number; removeSection: (index: number) => void }) {
  const { t } = useTranslation();
  const { id: courseId } = useParams();
  const { register, control, watch, formState: { errors } } = useFormContext<CourseFormData>();
  const { mutateAsync: deleteSectionAsync, isPending: isDeletingSection } = useDeleteSection();
  const [isExpanded, setIsExpanded] = useState(true);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const sectionId = watch(`sections.${sectionIndex}.id`);
  const sectionTitle = watch(`sections.${sectionIndex}.title`) || t('courses.thisSection', 'this section');

  const { fields: lessonFields, append: appendLesson, remove: removeLesson } = useFieldArray({
    control,
    name: `sections.${sectionIndex}.lessons`
  });

  const sectionErrors = errors.sections?.[sectionIndex];

  const handleDeleteClick = () => {
    if (sectionId) {
      setIsDeleteModalOpen(true);
    } else {
      removeSection(sectionIndex);
    }
  };

  const handleConfirmDelete = async () => {
    if (sectionId) {
      try {
        await deleteSectionAsync({ sectionId, courseId });
        removeSection(sectionIndex);
      } catch (err) {
        console.error("Failed to delete section:", err);
      }
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden transition-all duration-200 shadow-sm hover:shadow-md mb-4">
      {/* Section Header */}
      <div className="bg-gray-50 px-4 py-3 flex items-center justify-between border-b border-gray-200">
        <div className="flex items-center gap-3 flex-1">
          <GripVertical className="text-gray-400 cursor-grab shrink-0" size={20} />
          <div className="flex-1 flex flex-col">
             <input 
               {...register(`sections.${sectionIndex}.title`)}
               placeholder={t('courses.sectionTitlePlaceholder', 'e.g. Introduction to the Course')}
               className={`bg-transparent font-semibold text-[#163f5f] focus:outline-none focus:ring-1 focus:ring-[#163f5f] rounded px-2 py-1 w-full max-w-md placeholder:text-gray-400 ${sectionErrors?.title ? 'border-red-500 ring-1 ring-red-500' : ''}`}
             />
             {sectionErrors?.title && <span className="text-xs text-red-500 px-2 mt-0.5">{sectionErrors.title.message}</span>}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            type="button" 
            onClick={handleDeleteClick} 
            disabled={isDeletingSection}
            className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors cursor-pointer disabled:opacity-50" 
            title={t('common.delete', 'Delete')}
          >
            {isDeletingSection ? <Loader2 size={18} className="animate-spin text-red-500" /> : <Trash2 size={18} />}
          </button>
          <button type="button" onClick={() => setIsExpanded(!isExpanded)} className="p-1.5 text-gray-400 hover:text-[#163f5f] hover:bg-gray-200 rounded-md transition-colors cursor-pointer">
            {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
        </div>
      </div>

      <DeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        name={sectionTitle}
        onDelete={handleConfirmDelete}
      />

      {/* Section Body (Lessons) */}
      {isExpanded && (
        <div className="p-4 space-y-3 bg-white">
          {lessonFields.map((lesson, lessonIndex) => (
            <LessonItem 
              key={lesson.id} 
              sectionIndex={sectionIndex} 
              lessonIndex={lessonIndex} 
              removeLesson={removeLesson} 
            />
          ))}

          <button 
            type="button" 
            onClick={() => appendLesson({ title: "", duration: 0, type: "video" })}
            className="flex items-center gap-1.5 text-sm font-semibold text-[#163f5f] hover:text-[#1a4d74] mt-2 px-2 py-1.5 rounded-md hover:bg-[#f0f4f8] transition-colors cursor-pointer"
          >
            <Plus size={16} />
            {t('courses.addLesson', 'Add Lesson')}
          </button>
        </div>
      )}
    </div>
  );
}

export default function CurriculumStep() {
  const { t } = useTranslation();
  const { control, formState: { errors } } = useFormContext<CourseFormData>();
  const { fields: sectionFields, append: appendSection, remove: removeSection } = useFieldArray({
    control,
    name: "sections"
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-[#163f5f]">{t('courses.sections', 'Curriculum Sections')}</h3>
          <p className="text-sm text-gray-500 mt-0.5">{t('courseDetails.tabCurriculum', 'Curriculum')}</p>
        </div>
        <button 
          type="button"
          onClick={() => appendSection({ title: "", lessons: [{ title: "", duration: 0, type: "video" }] })}
          className="flex items-center gap-2 bg-[#f0f4f8] text-[#163f5f] font-semibold px-4 py-2 rounded-lg hover:bg-[#e2e8f0] transition-colors text-sm cursor-pointer"
        >
          <Plus size={16} />
          {t('courses.addSection', 'Add Section')}
        </button>
      </div>

      {errors.sections?.root && (
        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100 mb-4">
          {errors.sections.root.message}
        </div>
      )}

      {sectionFields.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl">
          <p className="text-gray-500 mb-3 font-medium">{t('courseDetails.noCurriculum', 'No curriculum sections available.')}</p>
          <button 
            type="button"
            onClick={() => appendSection({ title: "", lessons: [{ title: "", duration: 0, type: "video" }] })}
            className="inline-flex items-center gap-2 bg-white border border-gray-200 text-gray-700 font-semibold px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm shadow-sm cursor-pointer"
          >
            <Plus size={16} />
            {t('courses.addSection', 'Add Section')}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {sectionFields.map((section, index) => (
            <SectionItem key={section.id} sectionIndex={index} removeSection={removeSection} />
          ))}
        </div>
      )}
    </div>
  );
}
