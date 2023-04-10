package schema

import (
	"regexp"

	"entgo.io/ent"
	"entgo.io/ent/schema/edge"
	"entgo.io/ent/schema/field"
	"entgo.io/ent/schema/index"
	"github.com/google/uuid"
)

// Host holds the schema definition for the Host entity.
type Host struct {
	ent.Schema
}

// Fields of the Host.
func (Host) Fields() []ent.Field {
	return []ent.Field{
		// Int primary key
		field.UUID("id", uuid.UUID{}).Default(uuid.New),
		// IPv4 + MAC address
		field.String("ipv4").Match(regexp.MustCompile(`^([0-9]{1,3}\.){3}[0-9]{1,3}$`)).Unique().Immutable(),
		field.String("mac").Match(regexp.MustCompile(`^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$`)).Unique().Immutable(),
		// Amount of packets sent
		field.Int64("packets_sent").Positive().Default(0),
	}
}

func Indexes() []ent.Index {
	return []ent.Index{
		// An IPv4 address is unique in one scan
		index.Fields("id", "ipv4").Unique(),
		// A MAC address is unique in one scan
		index.Fields("id", "mac").Unique(),
		// Index for faster lookups
		index.Fields("id", "ipv4", "mac"),
	}
}

// Edges of the Host.
func (Host) Edges() []ent.Edge {
	return []ent.Edge{
		// One host has one scan
		edge.From("scan", Scan.Type).Ref("hosts").Unique(),
	}
}
