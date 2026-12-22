<script lang="ts">
	import {
		Field,
		FieldLabel,
		FieldDescription,
		FieldError
	} from '#registry/components/field/index.ts';
	import { Input } from '#registry/components/input/index.ts';
</script>

<div class="d-grid2">
	<Field name="server">
		<FieldLabel>Server name</FieldLabel><Input defaultValue="web-03" /><FieldDescription>
			Lowercase letters, numbers and dashes.
		</FieldDescription>
	</Field>
	<Field name="email" invalid>
		<FieldLabel>Email</FieldLabel><Input defaultValue="sara@" /><FieldError>
			Enter an email address like sara@example.com.
		</FieldError>
	</Field>
	<Field name="fa" dir="rtl" lang="fa">
		<FieldLabel>نام سرور</FieldLabel><Input placeholder="مثلاً وب ۳" /><FieldDescription>
			این نام در داشبورد نمایش داده می‌شود.
		</FieldDescription>
	</Field>
	<Field name="off" disabled>
		<FieldLabel>Plan</FieldLabel><Input defaultValue="Free" /><FieldDescription>
			Managed by your organization.
		</FieldDescription>
	</Field>
</div>
