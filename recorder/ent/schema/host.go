package schema

import (
	"entgo.io/ent"
	"entgo.io/ent/schema/field"
)

// Host holds the schema definition for the Host entity.
type Host struct {
	ent.Schema
}

// Fields of the Host.
func (Host) Fields() []ent.Field {
	return []ent.Field{
		// Int primary key
		field.Int("id").Unique().Immutable(),
		// IPv4 + MAC address
		field.String("ipv4").Unique().Immutable(),
		field.String("mac").Unique().Immutable(),
		// Amount of packets sent
		field.Int("packets_sent").Default(0),
	}
}

// Edges of the Host.
func (Host) Edges() []ent.Edge {
	return nil
}
