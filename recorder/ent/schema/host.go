package schema

import (
	"regexp"

	"entgo.io/contrib/entgql"
	"entgo.io/ent"
	"entgo.io/ent/schema"
	"entgo.io/ent/schema/edge"
	"entgo.io/ent/schema/field"
	"entgo.io/ent/schema/index"
)

// Host holds the schema definition for the Host entity.
type Host struct {
	ent.Schema
}

// Fields of the Host.
func (Host) Fields() []ent.Field {
	return []ent.Field{
		// Int primary key
		field.Int64("id").
			Unique().
			Immutable().
			StorageKey("id"),
		// Is ipv4 or ipv6?
		field.Bool("is_ipv4").
			Default(true).
			Immutable().
			Annotations(
				entgql.OrderField("IS_IPV4"),
			),
		// IP
		field.String("ip").
			MaxLen(39). // 39 is the max length of an IPv6 address
			Unique().
			Immutable().
			Annotations(
				entgql.OrderField("IP"),
			),
		// MAC
		field.String("mac").
			Match(regexp.MustCompile(`^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$`)).
			MaxLen(17).
			Unique().
			Immutable().
			Annotations(
				entgql.OrderField("MAC"),
			),
		// Amount of packets sent
		field.Int64("packets_sent").
			Positive().
			Default(0).
			Annotations(
				entgql.OrderField("PACKETS_SENT"),
			),
	}
}

func Indexes() []ent.Index {
	return []ent.Index{
		// An IPv4 address is unique in one scan
		index.Fields("id", "ip").Unique(),
		// A MAC address is unique in one scan
		index.Fields("id", "mac").Unique(),
		// Index for faster lookups
		index.Fields("id", "ip", "mac"),
	}
}

// Edges of the Host.
func (Host) Edges() []ent.Edge {
	return []ent.Edge{
		// One host has one scan
		edge.From("scan", Scan.Type).Ref("hosts").Unique(),
	}
}

func (Host) Annotations() []schema.Annotation {
	return []schema.Annotation{
		entgql.RelayConnection(),
		entgql.QueryField(),
		entgql.Mutations(entgql.MutationCreate()),
	}
}
