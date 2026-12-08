import { Link } from 'react-router-dom'
import { Input, Result } from 'antd'
import { Formik } from 'formik'
import * as yup from 'yup'
import { Button } from '../ui'

const schema = yup.object({ email: yup.string().trim().email('Enter a valid work email').required('Work email is required') })

// Demo request form (Formik + antd). Frontend only for now: shows a success state on submit.
export default function CTA() {
  return (
    <section id="contact" className="scroll-mt-20 bg-white px-6 py-24">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-ink-900 px-8 py-16 text-center sm:px-16">
        <div className="absolute -left-20 -top-20 size-72 rounded-full bg-gold-500/20 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 size-72 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="relative">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to see it <span className="gold-text font-display italic">in action?</span></h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-400">Book a 20-minute walkthrough tailored to your team, or explore the live demo right now.</p>
          <Formik initialValues={{ email: '' }} validationSchema={schema} onSubmit={async (_, { setStatus }) => { await new Promise((r) => setTimeout(r, 500)); setStatus('sent') }}>
            {({ values, errors, touched, status, isSubmitting, handleChange, handleBlur, handleSubmit }) => status === 'sent' ? (
              <Result status="success" className="[&_.ant-result-title]:!text-white" title="Thanks! We’ll be in touch within one business day." />
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mx-auto mt-8 max-w-lg">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Input name="email" size="large" type="email" placeholder="Work email" value={values.email} onChange={handleChange} onBlur={handleBlur}
                    status={touched.email && errors.email ? 'error' : undefined} className="!flex-1 !rounded-full !border-white/15 !bg-white/5 !text-white placeholder:!text-neutral-500" />
                  <Button type="submit" size="lg" loading={isSubmitting}>Book a Demo</Button>
                </div>
                {touched.email && errors.email && <p className="mt-2 text-left text-sm text-red-400">{errors.email}</p>}
              </form>
            )}
          </Formik>
          <Link to="/login" className="mt-6 inline-block text-sm text-neutral-400 underline-offset-4 hover:text-gold-300 hover:underline">or open the live demo →</Link>
        </div>
      </div>
    </section>
  )
}
