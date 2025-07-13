import { createFileRoute } from '@tanstack/react-router'
import AboutPage from "../../ui/page/AboutPage";

export const Route = createFileRoute('/aboutus/')({
  component: AboutPage,
})


