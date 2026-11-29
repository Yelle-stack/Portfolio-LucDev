import Title from "./Title"
import { Mail } from "lucide-react"

const Contact = () => {
  return (
    <section id="Contact" className="text-center my-20">
      <Title title="Me contacter" />
      <p className="mb-4">Un projet en tête ? Parlons-en.</p>
      <a href="mailto:lucdev@gmail.com" className="btn btn-accent">
        <Mail className="w-5 h-5" />
        Écrire un email
      </a>
    </section>
  )
}

export default Contact