<script lang="ts" setup>
import * as z from "zod";
import { useForm } from "vee-validate";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "~/components/ui/form";
import { toast } from "vue-sonner";

const required = (value: string) => !!value?.trim() || "This field is required";
const form = useForm({
  initialValues: { email: "", name: "", subject: "", text: "" },
  validationSchema: {
    email: (value: string) => z.email().safeParse(value).success || "Enter a valid email address",
    name: required,
    subject: required,
    text: required,
  },
});

const isSending = ref(false);

interface FetchError extends Error {
  statusCode?: number;
  data?: {
    statusCode?: number;
  };
}

const onSubmit = form.handleSubmit(async (values) => {
  isSending.value = true;
  try {
    await $fetch("/api/mail/send", {
      method: "POST",
      body: {
        from: values.email,
        subject: values.subject,
        content: values.text,
        name: values.name,
      },
    });
    toast.success("Mail sent successfully");
    form.resetForm();
  } catch (e) {
    const error = e as FetchError;
    let statusCode = 500;

    if (error.statusCode) {
      statusCode = error.statusCode;
    } else if (error.data && error.data.statusCode) {
      statusCode = error.data.statusCode;
    }

    if (statusCode === 429) {
      toast.error("Too many requests", {
        description: "Please try again later",
      });
    } else {
      toast.error("Your message couldn’t be sent", {
        description: "Try again or email contact@jjteoh.com.",
      });
    }
  } finally {
    isSending.value = false;
  }
});
</script>

<template>
  <form class="space-y-5" @submit="onSubmit">
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <FormField v-slot="{ componentField }" name="email">
        <FormItem>
          <FormLabel>Email</FormLabel>
          <FormControl>
            <Input
              type="email"
              placeholder="you@example.com"
              class="h-11 rounded-lg border-input bg-card"
              v-bind="componentField"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField v-slot="{ componentField }" name="name">
        <FormItem>
          <FormLabel>Name</FormLabel>
          <FormControl>
            <Input
              type="text"
              placeholder="Your name"
              class="h-11 rounded-lg border-input bg-card"
              v-bind="componentField"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>
    </div>

    <FormField v-slot="{ componentField }" name="subject">
      <FormItem>
        <FormLabel>Subject</FormLabel>
        <FormControl>
          <Input
            type="text"
            placeholder="Project, collaboration, or hello"
            class="h-11 rounded-lg border-input bg-card"
            v-bind="componentField"
          />
        </FormControl>
        <FormMessage />
      </FormItem>
    </FormField>

    <FormField v-slot="{ componentField }" name="text">
      <FormItem>
        <FormLabel>Message</FormLabel>
        <FormControl>
          <Textarea
            placeholder="Your message..."
            class="min-h-[140px] rounded-lg border-input bg-card"
            v-bind="componentField"
          />
        </FormControl>
        <FormMessage />
      </FormItem>
    </FormField>

    <div class="flex justify-end pt-2">
      <Button
        :disabled="isSending"
        type="submit"
        size="lg"
        class="w-full rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
      >
        <Icon v-if="isSending" name="lucide:loader-2" class="size-4 animate-spin mr-2" />
        <Icon v-else name="lucide:send" class="size-4 mr-2" />
        Send Message
      </Button>
    </div>
  </form>
</template>
