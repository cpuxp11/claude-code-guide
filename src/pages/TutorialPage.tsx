import { useState, useCallback, useMemo, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { courses } from '../data/tutorialData'
import { Sidebar } from '../components/Sidebar'
import { StepContent } from '../components/StepContent'
import { ProgressBar } from '../components/ProgressBar'

const STORAGE_KEY = 'claude-code-guide-completed'

function loadCompleted(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? new Set(JSON.parse(raw)) : new Set()
  } catch {
    return new Set()
  }
}

function saveCompleted(set: Set<string>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]))
}

export function TutorialPage() {
  const { courseId, stepIndex: stepParam } = useParams()
  const navigate = useNavigate()
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(loadCompleted)

  const course = useMemo(() => courses.find((c) => c.id === courseId), [courseId])
  const stepIndex = Number(stepParam ?? 0)
  const step = course?.steps[stepIndex]

  const totalAllSteps = useMemo(() => courses.reduce((a, c) => a + c.steps.length, 0), [])

  // Mark step as completed when viewed
  useEffect(() => {
    if (!course) return
    const key = `${course.id}-${stepIndex}`
    if (!completedSteps.has(key)) {
      const next = new Set(completedSteps)
      next.add(key)
      setCompletedSteps(next)
      saveCompleted(next)
    }
  }, [course, stepIndex]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleNavigate = useCallback(
    (cId: string, sIdx: number) => {
      navigate(`/course/${cId}/${sIdx}`)
    },
    [navigate]
  )

  const handleNext = useCallback(() => {
    if (!course) return
    if (stepIndex < course.steps.length - 1) {
      navigate(`/course/${course.id}/${stepIndex + 1}`)
    } else {
      // Move to next course
      const courseIdx = courses.findIndex((c) => c.id === course.id)
      if (courseIdx < courses.length - 1) {
        navigate(`/course/${courses[courseIdx + 1].id}/0`)
      }
    }
  }, [course, stepIndex, navigate])

  const handlePrev = useCallback(() => {
    if (!course) return
    if (stepIndex > 0) {
      navigate(`/course/${course.id}/${stepIndex - 1}`)
    } else {
      // Move to previous course's last step
      const courseIdx = courses.findIndex((c) => c.id === course.id)
      if (courseIdx > 0) {
        const prevCourse = courses[courseIdx - 1]
        navigate(`/course/${prevCourse.id}/${prevCourse.steps.length - 1}`)
      }
    }
  }, [course, stepIndex, navigate])

  // Scroll to top on step change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [courseId, stepIndex])

  if (!course || !step) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-text-muted">코스를 찾을 수 없습니다.</p>
      </div>
    )
  }

  const isFirst = stepIndex === 0 && courses[0].id === course.id
  const isLast = stepIndex === course.steps.length - 1 && courses[courses.length - 1].id === course.id

  return (
    <div className="min-h-screen bg-background">
      <ProgressBar current={completedSteps.size} total={totalAllSteps} />
      <Sidebar
        courses={courses}
        currentCourseId={course.id}
        currentStepIndex={stepIndex}
        completedSteps={completedSteps}
        onNavigate={handleNavigate}
      />
      <main className="lg:pl-72 min-h-screen pt-1.5">
        <div className="py-12 px-6">
          <StepContent
            step={step}
            currentIndex={stepIndex}
            totalSteps={course.steps.length}
            onNext={isLast ? undefined : handleNext}
            onPrev={isFirst ? undefined : handlePrev}
          />
        </div>
      </main>
    </div>
  )
}
