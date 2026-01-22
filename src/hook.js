import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setCourseData } from './store/geeksSlice'

export function useFetchCourseData() {
  const dispatch = useDispatch()

  const courseData = useSelector((store) => store.geeks.courses)

  async function getData() {
    if (courseData.length !== 0) return
    let Data = await fetch(
      'https://mocki.io/v1/18aba922-9e52-4445-a1ae-6847fbbc1236'
    )
    const jsonData = await Data.json()
    dispatch(setCourseData(jsonData))
  }

  useEffect(() => {
    getData()
  }, [courseData])
 


  return courseData
}
