import * as v from "valibot";
import { UUIDSchema } from "@schema/core";
import {
	ContentSchema, 
	ImageKeySchema,
	ImageLabelSchema,
	ImageSRCSchema,
	ImageURLSchema,
	GEOReachSchema,
	StepTwoSchema,
	TextSchema,
	TitleSchema,
	TopicSchema
} from "@schema/article";

export type FormStep = "start" | "image";

export const FormStepEnumeration: Record<FormStep, string> = {
	start: "Inicio",
	image: "Imagen",
};

export const StepOneSchema = v.object({
	title: TitleSchema,
	text: TextSchema,
	content: v.nullable(ContentSchema),
	"column-id": UUIDSchema
});
export { StepTwoSchema };
export const StepThreeSchema = v.object({
	"geographic-reach": v.optional(v.nullable(GEOReachSchema)),
	topics: v.optional(v.nullable(TopicSchema)),
});

export const OpinionSchema = v.object({
	id: UUIDSchema,
	title: TitleSchema,
	content: ContentSchema,
	text: TextSchema,
	geographic_reach: v.nullish(GEOReachSchema),
	topics: v.nullish(TopicSchema),
	picture: v.object({
		id: UUIDSchema,
		image_id: UUIDSchema,
		image_label: ImageLabelSchema,
		image_key: ImageKeySchema,
		image_src: ImageSRCSchema,
		image_url: ImageURLSchema
	}),
	column: v.object({
		id: UUIDSchema
	})
});
export const OpinionUpdateSchema = v.object({
	id: UUIDSchema,
	article : v.object({
		id: UUIDSchema,
		picture: v.object({
			id: UUIDSchema,
			image_id: UUIDSchema
		})
	}),
	title: TitleSchema,
	content: ContentSchema,
	text: TextSchema,
	picture: v.object({
		id: UUIDSchema,
		image_id: UUIDSchema,
		image_label: ImageLabelSchema,
		image_key: ImageKeySchema,
		image_src: ImageSRCSchema,
		image_url: ImageURLSchema
	}),
	column: v.object({
		id: UUIDSchema
	})
});