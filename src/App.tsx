import React, { useState, useEffect, useRef } from 'react';
import { TemplateId, ResumeData } from './types';
import { sampleResumeData, emptyResumeData } from './constants';
import { TemplateSelector } from './components/TemplateSelector';
import { FormSection } from './components/Form/FormSection';
import { PersonalInfoForm } from './components/Form/PersonalInfoForm';
import { SummaryForm } from './components/Form/SummaryForm';
import { EducationForm } from './components/Form/EducationForm';
import { SkillsForm } from './components/Form/SkillsForm';
import { ExperienceForm } from './components/Form/ExperienceForm';
import { ProjectsForm } from './components/Form/ProjectsForm';
import { CertificationsForm } from './components/Form/CertificationsForm';
import { DownloadModal } from './components/DownloadModal';
import { downloadAsWord } from './utils/download';
import { Download, RefreshCw, FileText, LayoutTemplate, Save, Trash2 } from 'lucide-react';

import {
  ModernTemplate,
  MinimalTemplate,
  CreativeTemplate,
  CorporateTemplate,
  ElegantTemplate,
} from './components/Preview';

const STORAGE_KEY = 'resumeBuilderData';

export default function App() {
  const [step, setStep] = useState<'template-selection' | 'builder'>('template-selection');
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateId>('modern');
  const [resumeData, setResumeData] = useState<ResumeData>(emptyResumeData);
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [mobileView, setMobileView] = useState<'form' | 'preview'>('form');

  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        setResumeData(JSON.parse(savedData));
      } catch (e) {
        console.error('Failed to parse saved resume data', e);
      }
    }
  }, []);

  const handleSave = () => {
    setIsSaving(true);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData));
    setTimeout(() => setIsSaving(false), 1000);
  };

  const handleLoadSample = () => {
    if (window.confirm('This will overwrite your current data. Are you sure?')) {
      setResumeData(sampleResumeData);
    }
  };

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      setResumeData(emptyResumeData);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const handleDownloadPdf = () => {
    setIsDownloadModalOpen(false);
    window.print();
  };

  const handleDownloadWord = () => {
    setIsDownloadModalOpen(false);
    downloadAsWord('resume-preview-content', 'resume.doc');
  };

  const renderTemplate = () => {
    switch (selectedTemplate) {
      case 'modern': return <ModernTemplate data={resumeData} />;
      case 'minimal': return <MinimalTemplate data={resumeData} />;
      case 'creative': return <CreativeTemplate data={resumeData} />;
      case 'corporate': return <CorporateTemplate data={resumeData} />;
      case 'elegant': return <ElegantTemplate data={resumeData} />;
      default: return <ModernTemplate data={resumeData} />;
    }
  };

  const isLinkedInMissing = !resumeData.personalInfo.linkedin.trim();

  if (step === 'template-selection') {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
              Choose Your Resume Template
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Select a professional template to get started. You can always change it later without losing your data.
            </p>
          </div>

          <TemplateSelector
            selectedTemplate={selectedTemplate}
            onSelect={setSelectedTemplate}
          />

          <div className="mt-12 text-center">
            <button
              onClick={() => setStep('builder')}
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-blue-600 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              Start Building Resume
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans flex flex-col h-screen overflow-hidden print-wrapper">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm z-10 flex-shrink-0 print-hidden">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">Resume Builder</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => setStep('template-selection')}
              className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <LayoutTemplate className="w-4 h-4" />
              Change Template
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Save className={`w-4 h-4 ${isSaving ? 'text-green-500' : ''}`} />
              {isSaving ? 'Saved!' : 'Save'}
            </button>
            <button
              onClick={() => setIsDownloadModalOpen(true)}
              className="flex items-center gap-2 px-5 py-2 text-sm font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
            >
              <Download className="w-4 h-4" />
              Download
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        {/* Mobile Toggle */}
        <div className="lg:hidden flex border-b border-gray-200 bg-white print-hidden shrink-0">
          <button
            onClick={() => setMobileView('form')}
            className={`flex-1 py-3 text-sm font-bold text-center border-b-2 transition-colors ${
              mobileView === 'form' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500'
            }`}
          >
            Edit Form
          </button>
          <button
            onClick={() => setMobileView('preview')}
            className={`flex-1 py-3 text-sm font-bold text-center border-b-2 transition-colors ${
              mobileView === 'preview' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500'
            }`}
          >
            Live Preview
          </button>
        </div>

        {/* Left Panel: Form */}
        <div className={`${mobileView === 'form' ? 'flex' : 'hidden'} lg:flex w-full lg:w-1/2 flex-col bg-gray-50 border-r border-gray-200 print-hidden overflow-y-auto`}>
          <div className="p-4 sm:p-6 max-w-3xl mx-auto w-full">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <h2 className="text-2xl font-bold text-gray-900">Resume Details</h2>
              <div className="flex gap-2">
                <button
                  onClick={handleLoadSample}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-100 rounded-md hover:bg-blue-200 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Load Sample
                </button>
                <button
                  onClick={handleClearData}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-700 bg-red-100 rounded-md hover:bg-red-200 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear All
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <FormSection title="Personal Information" defaultOpen={true}>
                <PersonalInfoForm
                  data={resumeData.personalInfo}
                  onChange={(data) => setResumeData({ ...resumeData, personalInfo: data })}
                />
              </FormSection>

              <FormSection title="Professional Summary" defaultOpen={false}>
                <SummaryForm
                  data={resumeData.summary}
                  onChange={(data) => setResumeData({ ...resumeData, summary: data })}
                />
              </FormSection>

              <FormSection title="Experience" defaultOpen={false}>
                <ExperienceForm
                  data={resumeData.experience}
                  onChange={(data) => setResumeData({ ...resumeData, experience: data })}
                />
              </FormSection>

              <FormSection title="Education" defaultOpen={false}>
                <EducationForm
                  data={resumeData.education}
                  onChange={(data) => setResumeData({ ...resumeData, education: data })}
                />
              </FormSection>

              <FormSection title="Skills" defaultOpen={false}>
                <SkillsForm
                  data={resumeData.skills}
                  onChange={(data) => setResumeData({ ...resumeData, skills: data })}
                />
              </FormSection>

              <FormSection title="Projects" defaultOpen={false}>
                <ProjectsForm
                  data={resumeData.projects}
                  onChange={(data) => setResumeData({ ...resumeData, projects: data })}
                />
              </FormSection>

              <FormSection title="Certifications / Awards" defaultOpen={false}>
                <CertificationsForm
                  data={resumeData.certifications}
                  onChange={(data) => setResumeData({ ...resumeData, certifications: data })}
                />
              </FormSection>
            </div>
            
            <div className="h-20"></div> {/* Bottom padding */}
          </div>
        </div>

        {/* Right Panel: Live Preview */}
        <div className={`${mobileView === 'preview' ? 'flex' : 'hidden'} lg:flex w-full lg:w-1/2 bg-gray-200 overflow-y-auto p-4 sm:p-8 justify-center print-preview-container`}>
          <div className="w-full max-w-[800px] shadow-2xl bg-white print-preview-content" id="resume-preview-content">
            {renderTemplate()}
          </div>
        </div>
      </main>

      <DownloadModal
        isOpen={isDownloadModalOpen}
        onClose={() => setIsDownloadModalOpen(false)}
        onDownloadPdf={handleDownloadPdf}
        onDownloadWord={handleDownloadWord}
        isLinkedInMissing={isLinkedInMissing}
      />
    </div>
  );
}
