import React from 'react';
import type { Devops } from '../type/types';
import { FormField, Input } from '../ui/FormElement';
import FormSectionWrapper from '../ui/FormSectionWrapper';

interface Props {
  data: Devops;
  handleChange: (section: 'devops', field: keyof Devops, value: string) => void;
}

const DevopsStep: React.FC<Props> = ({ data, handleChange }) => {
  const onInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    handleChange('devops', e.target.name as keyof Devops, e.target.value);
  };
  return (
    <FormSectionWrapper>
      <FormField label="Project Name" id="project_name">
        <Input type="text" name="project_name" id="project_name" value={data.project_name} onChange={onInputChange}/>
      </FormField>
      <FormField label="Target Organization" id="target_org">
        <Input type="text" name="target_org" id="target_org" value={data.target_org} onChange={onInputChange}/>
      </FormField>
      <FormField label="Target Token" id="target_Token">
        <Input type="password" name="target_Token" id="target_Token" value={data.target_Token} onChange={onInputChange}/>
      </FormField>
      <div className="md:col-span-2">
        <FormField label="Repos List (comma-separated)" id="reposList">
            <textarea
                name="repos_list"
                id="repos_list"
                value={data.repos_list}
                onChange={onInputChange}
                rows={4}
                className="block w-full px-4 py-2 bg-white/80 dark:bg-slate-700/80 border border-slate-300 dark:border-slate-600 rounded-lg 
                shadow-sm placeholder-slate-400 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition text-slate-900 dark:text-slate-50"
                placeholder="repo1,repo2,repo3"
            />
        </FormField>
      </div>
    </FormSectionWrapper>
  );
};
export default DevopsStep;