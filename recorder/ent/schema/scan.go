package schema

import (
	"time"

	"entgo.io/ent"
	"entgo.io/ent/schema/edge"
	"entgo.io/ent/schema/field"
	"github.com/google/uuid"
)

// Scan holds the schema definition for the Scan entity.
type Scan struct {
	ent.Schema
}

// Fields of the Scan.
func (Scan) Fields() []ent.Field {
	return []ent.Field{
		field.UUID("id", uuid.UUID{}).Default(uuid.New),
		//field.String("id").Default(uuid.NewString()).Immutable(),
		field.String("filename").NotEmpty(),
		field.Int64("total_hosts").Positive().Default(0),
		field.Int64("total_packets").Positive().Default(0),
		field.Int64("file_size").Positive().Default(0),
		field.Time("created_at").Immutable().Default(time.Now),
		field.Time("updated_at").Default(time.Now).UpdateDefault(time.Now),
		field.Time("deleted_at").Optional().Nillable(),
	}
}

// Edges of the Scan.
func (Scan) Edges() []ent.Edge {
	return []ent.Edge{
		// One scan can have many hosts
		edge.To("hosts", Host.Type).StorageKey(edge.Column("scan_id")),
	}
}
