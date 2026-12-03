import React from 'react';
import { redirect } from 'next/navigation';
import { getShowStudentSections } from '@/lib/globalData';
import SkillEnhancementClient from './SkillEnhancementClient';

export const metadata = {
  title: 'Skill Enhancement Programs | Oxavyn',
  description: 'Learn the technologies and problem-solving skills that help you become confident, capable and career ready.',
};

export const revalidate = 600;

export default async function SkillEnhancementPage() {
  const showStudentSections = await getShowStudentSections();

  if (!showStudentSections) {
    redirect('/students');
  }

  return <SkillEnhancementClient />;
}
