package schema

import (
	"time"

	"entgo.io/contrib/entgql"
	"entgo.io/ent"
	"entgo.io/ent/schema"
	"entgo.io/ent/schema/edge"
	"entgo.io/ent/schema/field"
)

// Scan holds the schema definition for the Scan entity.
type Scan struct {
	ent.Schema
}

// Fields of the Scan.
func (Scan) Fields() []ent.Field {
	return []ent.Field{
		// Int primary key
		field.Int64("id").
			Unique().
			Immutable().
			StorageKey("id"),
		// Filename
		field.String("filename").
			NotEmpty(),
		// Total hosts
		field.Int64("total_hosts").
			Positive().
			Default(0).
			Annotations(
				entgql.OrderField("TOTAL_HOSTS"),
			),
		// Total packets
		field.Int64("total_packets").
			Positive().
			Default(0).
			Annotations(
				entgql.OrderField("TOTAL_PACKETS"),
			),
		// File size
		field.Int64("file_size").
			Positive().
			Default(0).
			Annotations(
				entgql.OrderField("FILE_SIZE"),
			),
		// User ID
		field.String("user_id").
			NotEmpty(),
		// Created at
		field.Time("created_at").
			Immutable().
			Default(time.Now).
			Annotations(
				entgql.OrderField("CREATED_AT"),
			),
		// Updated at
		field.Time("updated_at").
			Default(time.Now).
			UpdateDefault(time.Now),
		// Deleted at
		field.Time("deleted_at").
			Optional().
			Nillable().
			Annotations(
				entgql.OrderField("DELETED_AT"),
			),
	}
}

// Edges of the Scan.
func (Scan) Edges() []ent.Edge {
	return []ent.Edge{
		// One scan can have many hosts
		edge.To("hosts", Host.Type).StorageKey(edge.Column("scan_id")),
	}
}

func (Scan) Annotations() []schema.Annotation {
	return []schema.Annotation{
		entgql.RelayConnection(),
		entgql.QueryField(),
		entgql.Mutations(
			entgql.MutationCreate().Description("Used to create a new scan"),
			entgql.MutationUpdate().Description("Used to update an existing scan"),
		),
	}
}
